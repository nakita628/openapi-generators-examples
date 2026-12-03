import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CorporateActionsRespSchema,
  DataQualitySchema,
  RegionSchema,
  SortSchema,
  _400Response,
  _401Response,
  _403Response,
  _429Response,
  _500Response,
} from '../components'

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

export const v1Handler = new Hono().get(
  '/v1/corporate-actions',
  describeRoute({
    description:
      'This endpoint provides data about the corporate actions for each given symbol over a specified time period.\n\nBy default (`data_quality=complete`), corporate actions that are still incomplete (for example, missing required fields such as ex-date or CUSIP/ISIN) and have not yet been processed are excluded from the response. Pass `data_quality=all` to also receive those early, incomplete records. Already-processed corporate actions are always returned when `data_quality=complete`, even if they would otherwise be considered incomplete.\n\n> ⚠️ Warning\n>\n> Currently Alpaca has no guarantees on the creation time of corporate actions. There may be delays in receiving corporate actions from our data providers, and there may be delays in processing and making them available via this API. As a result, corporate actions may not be available immediately after they are announced.\n',
    operationId: 'CorporateActions',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(CorporateActionsRespSchema)) },
        },
        description: 'OK',
        headers: {
          'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
          'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
          'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
        },
      },
      '400': _400Response,
      '401': _401Response,
      '403': _403Response,
      '429': _429Response,
      '500': _500Response,
    },
    security: [{ apiKey: [], apiSecret: [] }, { BasicAuth: [] }],
    summary: 'Corporate actions',
    tags: ['Corporate actions'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        symbols: Type.Optional(Type.String()),
        cusips: Type.Optional(Type.String()),
        types: Type.Optional(Type.String()),
        region: Type.Optional(RegionSchema),
        start: Type.Optional(Type.String({ format: 'date' })),
        end: Type.Optional(Type.String({ format: 'date' })),
        ids: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        data_quality: Type.Optional(DataQualitySchema),
        page_token: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Intersect([SortSchema, Type.String()])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
