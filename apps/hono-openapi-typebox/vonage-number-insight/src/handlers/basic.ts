import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { NiResponseJsonBasicSchema, NiResponseXmlBasicSchema } from '../components'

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

export const basicHandler = new Hono().get(
  '/basic/:format',
  describeRoute({
    description:
      'Provides [basic number insight](/number-insight/overview#basic-standard-and-advanced-apis) information about a number.\n\nNote that this endpoint also supports `POST` requests.\n',
    operationId: 'getNumberInsightBasic',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(NiResponseJsonBasicSchema)) },
          'text/xml': { schema: resolver(toStandardSchemaV1(NiResponseXmlBasicSchema)) },
        },
        description: 'OK',
      },
    },
    summary: 'Basic Number Insight',
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({ format: Type.Union([Type.Literal('json'), Type.Literal('xml')]) }),
    ),
  ),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        number: Type.String({ pattern: '^[0-9-+\\(\\)\\s]*$' }),
        country: Type.Optional(Type.String({ pattern: '[A-Z]{2}' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
