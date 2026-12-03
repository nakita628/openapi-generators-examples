import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'filter[status]': z
          .string()
          .meta({ examples: ['pending'] })
          .exactOptional(),
        'filter[created_at][gt]': z
          .string()
          .meta({ examples: ['2018-01-01T00:00:00.000000Z'] })
          .exactOptional(),
        'filter[created_at][lt]': z
          .string()
          .meta({ examples: ['2018-01-01T00:00:00.000000Z'] })
          .exactOptional(),
        'filter[phone_numbers.starting_number]': z
          .string()
          .meta({ examples: ['+19705555000'] })
          .exactOptional(),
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
    validator('param', z.object({ number_block_order_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
