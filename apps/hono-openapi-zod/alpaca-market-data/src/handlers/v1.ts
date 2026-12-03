import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      symbols: z.string().exactOptional(),
      cusips: z.string().exactOptional(),
      types: z.string().exactOptional(),
      region: RegionSchema.exactOptional(),
      start: z.iso.date().exactOptional(),
      end: z.iso.date().exactOptional(),
      ids: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      data_quality: DataQualitySchema.exactOptional(),
      page_token: z.string().exactOptional(),
      sort: z.intersection(SortSchema, z.string()).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
