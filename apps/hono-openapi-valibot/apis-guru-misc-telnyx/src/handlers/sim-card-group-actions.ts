import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        'filter[sim_card_group_id]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['47a1c2b0-cc7b-4ab1-bb98-b33fb0fc61b9'] }),
          ),
        ),
        'filter[status]': v.optional(
          v.pipe(
            v.picklist(['in-progress', 'completed', 'failed']),
            v.metadata({ examples: ['in-progress'] }),
          ),
        ),
        'filter[type]': v.optional(
          v.pipe(
            v.picklist(['set_private_wireless_gateway', 'remove_private_wireless_gateway']),
            v.metadata({ examples: ['set_private_wireless_gateway'] }),
          ),
        ),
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
