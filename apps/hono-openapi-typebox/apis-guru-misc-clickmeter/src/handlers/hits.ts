import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ApiCoreDtoClickStreamHitListPageSchema } from '../components'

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

export const hitsHandler = new Hono().get(
  '/hits',
  describeRoute({
    deprecated: false,
    operationId: 'Hits_GetHits',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ApiCoreDtoClickStreamHitListPageSchema)),
          },
          'text/json': {
            schema: resolver(toStandardSchemaV1(ApiCoreDtoClickStreamHitListPageSchema)),
          },
        },
        description: '',
      },
      '401': { description: 'Unauthorized' },
      '500': { description: 'Internal Server Error' },
    },
    summary: 'Retrieve the list of events related to this account.',
    tags: ['Hits'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        timeframe: Type.Union([
          Type.Literal('yesterday'),
          Type.Literal('last7'),
          Type.Literal('last30'),
          Type.Literal('lastmonth'),
          Type.Literal('currentmonth'),
          Type.Literal('previousmonth'),
          Type.Literal('last90'),
          Type.Literal('last120'),
          Type.Literal('last180'),
          Type.Literal('custom'),
        ]),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(Type.String()),
        fromDay: Type.Optional(Type.String()),
        toDay: Type.Optional(Type.String()),
        filter: Type.Optional(
          Type.Union([
            Type.Literal('spiders'),
            Type.Literal('uniques'),
            Type.Literal('nonuniques'),
            Type.Literal('conversions'),
          ]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
