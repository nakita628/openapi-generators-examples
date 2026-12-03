import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  GenericErrorResponseResponse,
  OTAUpdateResponseResponse,
  SearchOTAUpdateResponseResponse,
} from '../components'

export const otaUpdatesHandler = new Hono()
  .get(
    '/ota_updates',
    describeRoute({
      operationId: 'OTAUpdatesList',
      responses: { '200': SearchOTAUpdateResponseResponse, default: GenericErrorResponseResponse },
      summary: 'List OTA updates',
      tags: ['OTA updates'],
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
        'filter[status]': v.optional(
          v.pipe(
            v.picklist(['in-progress', 'completed', 'failed']),
            v.metadata({ examples: ['in-progress'] }),
          ),
        ),
        'filter[sim_card_id]': v.optional(v.string()),
        'filter[type]': v.optional(
          v.pipe(
            v.literal('sim_card_network_preferences'),
            v.metadata({ examples: ['sim_card_network_preferences'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ota_updates/:id',
    describeRoute({
      description: 'This API returns the details of an Over the Air (OTA) update.',
      operationId: 'OTAUpdateGET',
      responses: { '200': OTAUpdateResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Get OTA update',
      tags: ['OTA updates'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
