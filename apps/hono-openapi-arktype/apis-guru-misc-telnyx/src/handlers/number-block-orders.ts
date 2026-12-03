import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateNumberBlockOrderRequestSchema,
  GenericErrorResponseResponse,
  ListNumberBlockOrdersResponseResponse,
  NumberBlockOrderResponseResponse,
} from '../components'

export const numberBlockOrdersHandler = new Hono()
  .get(
    '/number_block_orders',
    describeRoute({
      description: 'Get a paginated list of number block orders.',
      operationId: 'listNumberBlockOrders',
      responses: {
        '200': ListNumberBlockOrdersResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'List number block orders',
      tags: ['Number Block Orders'],
    }),
    validator(
      'query',
      type({
        'filter[status]?': 'string',
        'filter[created_at][gt]?': 'string',
        'filter[created_at][lt]?': 'string',
        'filter[phone_numbers.starting_number]?': 'string',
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
    '/number_block_orders',
    describeRoute({
      description: 'Creates a phone number block order.',
      operationId: 'createNumberBlockOrder',
      responses: { '200': NumberBlockOrderResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Create a number block order',
      tags: ['Number Block Orders'],
    }),
    validator('json', CreateNumberBlockOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/number_block_orders/:number_block_order_id',
    describeRoute({
      description: 'Get an existing phone number block order.',
      operationId: 'retrieveNumberBlockOrder',
      responses: { '200': NumberBlockOrderResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Retrieve a number block order',
      tags: ['Number Block Orders'],
    }),
    validator('param', type({ number_block_order_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
