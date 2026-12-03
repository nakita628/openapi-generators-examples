import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DateFilterSchema,
  MetadataSchema,
  AdrIdSchema,
  AddressEditableSchema,
  AddressErrorResponse,
  AllAddressesResponse,
  PostAddressResponse,
  AddressResponse,
  AddressDeletedResponse,
} from '../components'

export const addressesHandler = new Hono()
  .get(
    '/addresses',
    describeRoute({
      operationId: 'addresses_list',
      summary: 'List',
      description:
        'Returns a list of your addresses. The addresses are returned sorted by creation date, with the most recently created addresses appearing first.',
      tags: ['Addresses'],
      responses: { '200': AllAddressesResponse, default: AddressErrorResponse },
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'date_created?': DateFilterSchema,
        'metadata?': MetadataSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/addresses',
    describeRoute({
      operationId: 'address_create',
      summary: 'Create',
      description: 'Creates a new address given information',
      tags: ['Addresses'],
      responses: { '200': PostAddressResponse, default: AddressErrorResponse },
    }),
    validator('json', AddressEditableSchema),
    validator('form', AddressEditableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addresses/:adr_id',
    describeRoute({
      operationId: 'address_retrieve',
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing address. You need only supply the unique identifier that was returned upon address creation.',
      tags: ['Addresses'],
      responses: { '200': AddressResponse, default: AddressErrorResponse },
    }),
    validator('param', type({ adr_id: AdrIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/addresses/:adr_id',
    describeRoute({
      operationId: 'address_delete',
      summary: 'Delete',
      description:
        'Deletes the details of an existing address. You need only supply the unique identifier that was returned upon address creation.',
      tags: ['Addresses'],
      responses: { '200': AddressDeletedResponse, default: AddressErrorResponse },
    }),
    validator('param', type({ adr_id: AdrIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
