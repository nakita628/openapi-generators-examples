import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'filter[status]': z.string().exactOptional(),
        'filter[created_at][gt]': z.string().exactOptional(),
        'filter[created_at][lt]': z.string().exactOptional(),
        'filter[phone_numbers_count]': z.string().exactOptional(),
        'filter[customer_reference]': z.string().exactOptional(),
        'filter[requirements_met]': z.stringbool().exactOptional(),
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
    validator('param', z.object({ number_order_id: z.string() })),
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
    validator('param', z.object({ number_order_id: z.string() })),
    validator('json', UpdateNumberOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
