import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'filter[user_id]?': 'string.uuid',
        'filter[order_request_id]?': 'string.uuid',
        'filter[country_code]?': 'string',
        'filter[phone_number_type]?': 'string',
        'filter[phone_numbers_count]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
    validator('param', type({ sub_number_order_id: 'string' })),
    validator(
      'query',
      type({
        'filter[include_phone_numbers]?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    validator('param', type({ sub_number_order_id: 'string' })),
    validator('json', UpdateSubNumberOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
