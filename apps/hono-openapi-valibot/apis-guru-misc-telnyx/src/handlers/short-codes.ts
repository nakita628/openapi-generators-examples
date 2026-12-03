import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        'filter[messaging_profile_id]': v.optional(v.string()),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', UpdateShortCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
