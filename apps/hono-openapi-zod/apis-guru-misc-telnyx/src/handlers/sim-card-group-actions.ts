import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
        'filter[sim_card_group_id]': z
          .uuid()
          .meta({ examples: ['47a1c2b0-cc7b-4ab1-bb98-b33fb0fc61b9'] })
          .exactOptional(),
        'filter[status]': z
          .enum(['in-progress', 'completed', 'failed'])
          .meta({ examples: ['in-progress'] })
          .exactOptional(),
        'filter[type]': z
          .enum(['set_private_wireless_gateway', 'remove_private_wireless_gateway'])
          .meta({ examples: ['set_private_wireless_gateway'] })
          .exactOptional(),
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
    validator(
      'param',
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
