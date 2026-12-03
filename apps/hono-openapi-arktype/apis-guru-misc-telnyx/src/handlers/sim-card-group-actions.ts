import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GenericErrorResponseResponse,
  SIMCardGroupActionResponseResponse,
  SimCardGroupActionCollectionResponseResponse,
} from '../components'

export const simCardGroupActionsHandler = new Hono()
  .get(
    '/sim_card_group_actions',
    describeRoute({
      description:
        'This API allows listing a paginated collection a SIM card group actions. It allows to explore a collection of existing asynchronous operation using specific filters.',
      operationId: 'SimCardGroupActionsGet',
      responses: {
        '200': SimCardGroupActionCollectionResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'List SIM card group actions',
      tags: ['SIM Card Group Actions'],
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
        'filter[sim_card_group_id]?': 'string.uuid',
        'filter[status]?': "'in-progress' | 'completed' | 'failed'",
        'filter[type]?': "'set_private_wireless_gateway' | 'remove_private_wireless_gateway'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim_card_group_actions/:id',
    describeRoute({
      description:
        'This API allows fetching detailed information about a SIM card group action resource to make follow-ups in an existing asynchronous operation.',
      operationId: 'SimCardGroupActionGet',
      responses: {
        '200': SIMCardGroupActionResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Get SIM card group action details',
      tags: ['SIM Card Group Actions'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
