import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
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
        'filter[customer_reference][eq]': v.optional(v.string()),
        'filter[customer_reference][contains]': v.optional(v.string()),
        'filter[used_as_emergency]': v.optional(v.string(), 'null'),
        'filter[street_address][contains]': v.optional(v.string(), 'null'),
        'filter[address_book][eq]': v.optional(v.string(), 'null'),
        sort: v.pipe(
          v.optional(
            v.picklist([
              'created_at',
              'first_name',
              'last_name',
              'business_name',
              'street_address',
            ]),
            'created_at',
          ),
          v.metadata({ examples: ['street_address'] }),
        ),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
