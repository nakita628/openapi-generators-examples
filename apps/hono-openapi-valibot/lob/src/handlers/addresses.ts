import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        date_created: v.optional(DateFilterSchema),
        metadata: v.optional(MetadataSchema),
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
    validator('param', v.object({ adr_id: AdrIdSchema })),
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
    validator('param', v.object({ adr_id: AdrIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
