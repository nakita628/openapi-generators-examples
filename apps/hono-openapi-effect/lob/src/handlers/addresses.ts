import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          'before/after': Schema.optionalKey(
            Schema.Struct({
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                }),
              ),
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                }),
              ),
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
              ),
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          date_created: Schema.optionalKey(DateFilterSchema),
          metadata: Schema.optionalKey(MetadataSchema),
        }),
      ),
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
    validator('json', Schema.toStandardSchemaV1(AddressEditableSchema)),
    validator('form', Schema.toStandardSchemaV1(AddressEditableSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ adr_id: AdrIdSchema }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ adr_id: AdrIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
