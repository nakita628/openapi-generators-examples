import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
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
        'filter[customer_reference][eq]': z.string().exactOptional(),
        'filter[customer_reference][contains]': z.string().exactOptional(),
        'filter[used_as_emergency]': z.string().default('null').exactOptional(),
        'filter[street_address][contains]': z.string().default('null').exactOptional(),
        'filter[address_book][eq]': z.string().default('null').exactOptional(),
        sort: z
          .enum(['created_at', 'first_name', 'last_name', 'business_name', 'street_address'])
          .default('created_at')
          .meta({ examples: ['street_address'] })
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
