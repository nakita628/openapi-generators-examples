import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorResponse } from '../components'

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

export const statsHandler = new Hono().get(
  '/stats',
  describeRoute({
    summary: 'Retrieve usage statistics for an application',
    operationId: 'getStats',
    description:
      'The Ably system can be queried to obtain usage statistics for a given application, and results are provided aggregated across all channels in use in the application in the specified period. Stats may be used to track usage against account quotas.',
    tags: ['Stats'],
    responses: {
      '2XX': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) } },
      },
      default: ErrorResponse,
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        format: Type.Optional(
          Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('msgpack'),
            Type.Literal('html'),
          ]),
        ),
        start: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(Type.String({ default: 'now' })),
        direction: Type.Optional(
          Type.Union([Type.Literal('forwards'), Type.Literal('backwards')], {
            default: 'backwards',
          }),
        ),
        unit: Type.Optional(
          Type.Union(
            [
              Type.Literal('minute'),
              Type.Literal('hour'),
              Type.Literal('day'),
              Type.Literal('month'),
            ],
            { default: 'minute' },
          ),
        ),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
