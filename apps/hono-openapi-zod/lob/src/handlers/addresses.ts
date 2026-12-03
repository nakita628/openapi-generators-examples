import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DateFilterSchema,
  MetadataSchema,
  AdrIdSchema,
  AddressEditableUsSchema,
  AddressEditableIntlSchema,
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        date_created: DateFilterSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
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
    validator('form', z.union([AddressEditableUsSchema, AddressEditableIntlSchema])),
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
    validator('param', z.object({ adr_id: AdrIdSchema })),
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
    validator('param', z.object({ adr_id: AdrIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
