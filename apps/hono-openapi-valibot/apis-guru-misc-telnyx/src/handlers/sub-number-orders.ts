import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UpdateSubNumberOrderRequestSchema,
  GenericErrorResponseResponse,
  ListSubNumberOrdersResponseResponse,
  SubNumberOrderResponseResponse,
} from '../components'

export const subNumberOrdersHandler = new Hono()
  .get(
    '/sub_number_orders',
    describeRoute({
      description: 'Get a paginated list of sub number orders.',
      operationId: 'listSubNumberOrders',
      responses: {
        '200': ListSubNumberOrdersResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'List sub number orders',
      tags: ['Number Orders'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          'filter[user_id]': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['d70873cd-7c98-401a-81b6-b1ae08246995'] }),
          ),
          'filter[order_request_id]': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c293'] }),
          ),
          'filter[country_code]': v.pipe(v.string(), v.metadata({ examples: ['US'] })),
          'filter[phone_number_type]': v.pipe(v.string(), v.metadata({ examples: ['local'] })),
          'filter[phone_numbers_count]': v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sub_number_orders/:sub_number_order_id',
    describeRoute({
      description: 'Get an existing sub number order.',
      operationId: 'retrieveSubNumberOrder',
      responses: { '200': SubNumberOrderResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Retrieve a sub number order',
      tags: ['Number Orders'],
    }),
    validator('param', v.object({ sub_number_order_id: v.string() })),
    validator(
      'query',
      v.object({
        'filter[include_phone_numbers]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sub_number_orders/:sub_number_order_id',
    describeRoute({
      description: 'Updates a sub number order.',
      operationId: 'updateSubNumberOrder',
      responses: { '200': SubNumberOrderResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Update a sub number order',
      tags: ['Number Orders'],
    }),
    validator('param', v.object({ sub_number_order_id: v.string() })),
    validator('json', UpdateSubNumberOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
