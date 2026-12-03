import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
        'filter[status]': z
          .enum(['in-progress', 'completed', 'failed'])
          .meta({ examples: ['in-progress'] })
          .exactOptional(),
        'filter[sim_card_id]': z.string().exactOptional(),
        'filter[type]': z
          .literal('sim_card_network_preferences')
          .meta({ examples: ['sim_card_network_preferences'] })
          .exactOptional(),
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
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
