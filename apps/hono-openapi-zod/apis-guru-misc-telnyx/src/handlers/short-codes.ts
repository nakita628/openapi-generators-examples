import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UpdateShortCodeRequestSchema,
  GenericErrorResponseResponse,
  ListShortCodesResponseResponse,
  ShortCodeResponseResponse,
} from '../components'

export const shortCodesHandler = new Hono()
  .get(
    '/short_codes',
    describeRoute({
      operationId: 'listShortCodes',
      responses: { '200': ListShortCodesResponseResponse, default: GenericErrorResponseResponse },
      summary: 'List short codes',
      tags: ['Short Codes'],
    }),
    validator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[messaging_profile_id]': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/short_codes/:id',
    describeRoute({
      operationId: 'retrieveShortCode',
      responses: { '200': ShortCodeResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Retrieve a short code',
      tags: ['Short Codes'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/short_codes/:id',
    describeRoute({
      description:
        'Update the settings for a specific short code. To unbind a short code from a profile, set the `messaging_profile_id` to `null` or an empty string.',
      operationId: 'updateShortCode',
      responses: { '200': ShortCodeResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Update short code',
      tags: ['Short Codes'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('json', UpdateShortCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
