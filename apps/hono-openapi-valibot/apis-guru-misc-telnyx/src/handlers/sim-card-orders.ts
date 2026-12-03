import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  SimCardOrderCreateSchema,
  CreateSimCardOrderResponseResponse,
  GenericErrorResponseResponse,
  GetAllSimCardOrdersResponseResponse,
  GetSimCardOrderResponseResponse,
  ResourceNotFoundResponse,
} from '../components'

export const simCardOrdersHandler = new Hono()
  .get(
    '/sim_card_orders',
    describeRoute({
      description: 'Get all SIM card orders according to filters.',
      operationId: 'SimCardOrdersGet',
      responses: {
        '200': GetAllSimCardOrdersResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Get all SIM card orders',
      tags: ['SIM Card Orders'],
    }),
    validator(
      'query',
      v.object({
        'filter[created_at]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] })),
        ),
        'filter[updated_at]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2018-02-02T22:25:27.521Z'] })),
        ),
        'filter[quantity]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [21] }),
          ),
        ),
        'filter[cost.amount]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['2.53'] }))),
        'filter[cost.currency]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['USD'] }))),
        'filter[address.id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        ),
        'filter[address.street_address]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['311 W Superior St'] })),
        ),
        'filter[address.extended_address]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['Suite 504'] })),
        ),
        'filter[address.locality]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['Chicago'] })),
        ),
        'filter[address.administrative_area]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['IL'] })),
        ),
        'filter[address.country_code]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['US'] })),
        ),
        'filter[address.postal_code]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['60654'] })),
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
    '/sim_card_orders',
    describeRoute({
      description: 'Creates a new order for SIM cards.',
      operationId: 'SimCardOrdersPost',
      responses: {
        '200': CreateSimCardOrderResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Create a SIM card order',
      tags: ['SIM Card Orders'],
    }),
    validator('json', SimCardOrderCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim_card_orders/:id',
    describeRoute({
      description: 'Get a single SIM card order by its ID.',
      operationId: 'SimCardOrderGet',
      responses: {
        '200': GetSimCardOrderResponseResponse,
        '404': ResourceNotFoundResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Get a single SIM card order',
      tags: ['SIM Card Orders'],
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
