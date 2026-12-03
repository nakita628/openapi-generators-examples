import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'filter[status]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['pending'] }))),
        'filter[created_at][gt]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'] })),
        ),
        'filter[created_at][lt]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'] })),
        ),
        'filter[phone_numbers.starting_number]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['+19705555000'] })),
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
    validator('param', v.object({ number_block_order_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
