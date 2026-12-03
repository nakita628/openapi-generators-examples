import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'filter[created_at]?': 'string',
        'filter[updated_at]?': 'string',
        'filter[quantity]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter[cost.amount]?': 'string',
        'filter[cost.currency]?': 'string',
        'filter[address.id]?': 'string',
        'filter[address.street_address]?': 'string',
        'filter[address.extended_address]?': 'string',
        'filter[address.locality]?': 'string',
        'filter[address.administrative_area]?': 'string',
        'filter[address.country_code]?': 'string',
        'filter[address.postal_code]?': 'string',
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
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
