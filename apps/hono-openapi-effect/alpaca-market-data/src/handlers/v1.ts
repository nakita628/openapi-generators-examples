import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CorporateActionsRespSchema,
  _400Response,
  _401Response,
  _403Response,
  _429Response,
  _500Response,
} from '../components'

export const v1Handler = new Hono().get(
  '/v1/corporate-actions',
  describeRoute({
    description:
      'This endpoint provides data about the corporate actions for each given symbol over a specified time period.\n\nBy default (`data_quality=complete`), corporate actions that are still incomplete (for example, missing required fields such as ex-date or CUSIP/ISIN) and have not yet been processed are excluded from the response. Pass `data_quality=all` to also receive those early, incomplete records. Already-processed corporate actions are always returned when `data_quality=complete`, even if they would otherwise be considered incomplete.\n\n> ⚠️ Warning\n>\n> Currently Alpaca has no guarantees on the creation time of corporate actions. There may be delays in receiving corporate actions from our data providers, and there may be delays in processing and making them available via this API. As a result, corporate actions may not be available immediately after they are announced.\n',
    operationId: 'CorporateActions',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CorporateActionsRespSchema)),
          },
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        symbols: Schema.optionalKey(Schema.String),
        cusips: Schema.optionalKey(Schema.String),
        types: Schema.optionalKey(Schema.String),
        region: Schema.Literals(['us', 'non_us', 'all'])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('us')))
          .annotate({
            description:
              'The region to filter corporate actions by.\n\n- `us`: only US corporate actions\n- `non_us`: only non-US corporate actions\n- `all`: both US and non-US corporate actions\n',
          }),
        start: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        ids: Schema.optionalKey(Schema.String),
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        data_quality: Schema.Literals(['complete', 'all'])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('complete')))
          .annotate({
            description:
              'Controls which corporate actions are returned based on data quality.\n\n- `complete` (default): exclude corporate actions that are still missing required\n  fields (for example, ex-date or CUSIP/ISIN) and have not yet been processed.\n  Already-processed corporate actions are always included, even if they would\n  otherwise be considered incomplete.\n- `all`: return matching corporate actions regardless of field completeness.\n',
          }),
        page_token: Schema.optionalKey(Schema.String),
        sort: Schema.Literals(['asc', 'desc'])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
          .annotate({ description: 'Sort data in ascending or descending order.' })
          .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
