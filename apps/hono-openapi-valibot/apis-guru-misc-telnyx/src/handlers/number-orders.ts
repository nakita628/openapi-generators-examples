import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'filter[status]': v.optional(v.string()),
        'filter[created_at][gt]': v.optional(v.string()),
        'filter[created_at][lt]': v.optional(v.string()),
        'filter[phone_numbers_count]': v.optional(v.string()),
        'filter[customer_reference]': v.optional(v.string()),
        'filter[requirements_met]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
    validator('param', v.object({ number_order_id: v.string() })),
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
    validator('param', v.object({ number_order_id: v.string() })),
    validator('json', UpdateNumberOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
