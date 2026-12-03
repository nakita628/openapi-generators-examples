import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateNumberOrderRequestSchema,
  UpdateNumberOrderRequestSchema,
  GenericErrorResponseResponse,
  ListNumberOrdersResponseResponse,
  NumberOrderResponseResponse,
} from '../components'

export const numberOrdersHandler = new Hono()
  .get(
    '/number_orders',
    describeRoute({
      description: 'Get a paginated list of number orders.',
      operationId: 'listNumberOrders',
      responses: { '200': ListNumberOrdersResponseResponse, default: GenericErrorResponseResponse },
      summary: 'List number orders',
      tags: ['Number Orders'],
    }),
    validator(
      'query',
      type({
        'filter[status]?': 'string',
        'filter[created_at][gt]?': 'string',
        'filter[created_at][lt]?': 'string',
        'filter[phone_numbers_count]?': 'string',
        'filter[customer_reference]?': 'string',
        'filter[requirements_met]?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/number_orders',
    describeRoute({
      description: 'Creates a phone number order.',
      operationId: 'createNumberOrder',
      responses: { '200': NumberOrderResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Create a number order',
      tags: ['Number Orders'],
    }),
    validator('json', CreateNumberOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/number_orders/:number_order_id',
    describeRoute({
      description: 'Get an existing phone number order.',
      operationId: 'retrieveNumberOrder',
      responses: { '200': NumberOrderResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Retrieve a number order',
      tags: ['Number Orders'],
    }),
    validator('param', type({ number_order_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/number_orders/:number_order_id',
    describeRoute({
      description: 'Updates a phone number order.',
      operationId: 'updateNumberOrder',
      responses: { '200': NumberOrderResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Update a number order',
      tags: ['Number Orders'],
    }),
    validator('param', type({ number_order_id: 'string' })),
    validator('json', UpdateNumberOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
