import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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

export const v1Handler = new Hono().get(
  '/v1/corporate-actions',
  describeRoute({
    description:
      'This endpoint provides data about the corporate actions for each given symbol over a specified time period.\n\nBy default (`data_quality=complete`), corporate actions that are still incomplete (for example, missing required fields such as ex-date or CUSIP/ISIN) and have not yet been processed are excluded from the response. Pass `data_quality=all` to also receive those early, incomplete records. Already-processed corporate actions are always returned when `data_quality=complete`, even if they would otherwise be considered incomplete.\n\n> ⚠️ Warning\n>\n> Currently Alpaca has no guarantees on the creation time of corporate actions. There may be delays in receiving corporate actions from our data providers, and there may be delays in processing and making them available via this API. As a result, corporate actions may not be available immediately after they are announced.\n',
    operationId: 'CorporateActions',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(CorporateActionsRespSchema) } },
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
    v.object({
      symbols: v.optional(v.string()),
      cusips: v.optional(v.string()),
      types: v.optional(v.string()),
      region: v.optional(RegionSchema),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      ids: v.optional(v.string()),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
      data_quality: v.optional(DataQualitySchema),
      page_token: v.optional(v.string()),
      sort: v.optional(v.intersect([SortSchema, v.string()])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
