import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'filter[created_at]': z
          .string()
          .meta({ examples: ['2018-02-02T22:25:27.521Z'] })
          .exactOptional(),
        'filter[updated_at]': z
          .string()
          .meta({ examples: ['2018-02-02T22:25:27.521Z'] })
          .exactOptional(),
        'filter[quantity]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [21] })
          .exactOptional(),
        'filter[cost.amount]': z
          .string()
          .meta({ examples: ['2.53'] })
          .exactOptional(),
        'filter[cost.currency]': z
          .string()
          .meta({ examples: ['USD'] })
          .exactOptional(),
        'filter[address.id]': z
          .string()
          .meta({ examples: ['1293384261075731499'] })
          .exactOptional(),
        'filter[address.street_address]': z
          .string()
          .meta({ examples: ['311 W Superior St'] })
          .exactOptional(),
        'filter[address.extended_address]': z
          .string()
          .meta({ examples: ['Suite 504'] })
          .exactOptional(),
        'filter[address.locality]': z
          .string()
          .meta({ examples: ['Chicago'] })
          .exactOptional(),
        'filter[address.administrative_area]': z
          .string()
          .meta({ examples: ['IL'] })
          .exactOptional(),
        'filter[address.country_code]': z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        'filter[address.postal_code]': z
          .string()
          .meta({ examples: ['60654'] })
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
      z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
