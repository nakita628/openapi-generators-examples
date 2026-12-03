import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[status]?': "'in-progress' | 'completed' | 'failed'",
        'filter[sim_card_id]?': 'string',
        'filter[type]?': "'sim_card_network_preferences'",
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
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
