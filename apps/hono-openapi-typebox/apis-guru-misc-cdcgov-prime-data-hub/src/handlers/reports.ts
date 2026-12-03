import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ReportSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const reportsHandler = new Hono().post(
  '/reports',
  describeRoute({
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ReportSchema)) } },
        description: 'OK',
      },
      '201': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ReportSchema)) } },
        description: 'Created. A report was created, but items may have been rejected.',
      },
      '400': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ReportSchema)) } },
        description: 'Invalid request. No report created.',
      },
      '500': { description: 'Internal Server Error' },
    },
    security: [{ ApiKeyAuth: [] }],
    summary: 'Post a report to the data hub',
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        client: Type.String(),
        option: Type.Optional(
          Type.Union([
            Type.Literal('ValidatePayload'),
            Type.Literal('CheckConnections'),
            Type.Literal('SendImmediately'),
            Type.Literal('SkipSend'),
            Type.Literal('SkipInvalidItems'),
          ]),
        ),
        default: Type.Optional(Type.Array(Type.String())),
        routeTo: Type.Optional(Type.Array(Type.String())),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
