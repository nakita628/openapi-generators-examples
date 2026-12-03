import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AddressCreateSchema,
  ValidateAddressRequestSchema,
  AddressResponseResponse,
  GetAllAddressResponseResponse,
  ValidateAddressResponseResponse,
} from '../components'

export const addressesHandler = new Hono()
  .get(
    '/addresses',
    describeRoute({
      description: 'Returns a list of your addresses.',
      operationId: 'findAddresss',
      responses: {
        '200': GetAllAddressResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
      },
      summary: 'List all addresses',
      tags: ['Addresses'],
    }),
    validator(
      'query',
      type({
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
        'filter[customer_reference][eq]?': 'string',
        'filter[customer_reference][contains]?': 'string',
        'filter[used_as_emergency]?': 'string',
        'filter[street_address][contains]?': 'string',
        'filter[address_book][eq]?': 'string',
        'sort?': "'created_at' | 'first_name' | 'last_name' | 'business_name' | 'street_address'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/addresses',
    describeRoute({
      description: 'Creates an address.',
      operationId: 'CreateAddress',
      responses: { '200': AddressResponseResponse, '422': { description: 'Bad request' } },
      summary: 'Creates an address',
      tags: ['Addresses'],
    }),
    validator('json', AddressCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/addresses/actions/validate',
    describeRoute({
      description: 'Validates an address for emergency services.',
      operationId: 'validateAddress',
      responses: { '200': ValidateAddressResponseResponse, '422': { description: 'Bad request' } },
      summary: 'Validate an address',
      tags: ['Addresses'],
    }),
    validator('json', ValidateAddressRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addresses/:id',
    describeRoute({
      description: 'Retrieves the details of an existing address.',
      operationId: 'getAddress',
      responses: {
        '200': AddressResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Retrieve an address',
      tags: ['Addresses'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/addresses/:id',
    describeRoute({
      description: 'Deletes an existing address.',
      operationId: 'DeleteAddress',
      responses: {
        '200': AddressResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Deletes an address',
      tags: ['Addresses'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
