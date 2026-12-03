import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CreateContactOptionsSchema,
  CreateContactResponseSuccessSchema,
  GetContactResponseSuccessSchema,
  UpdateContactOptionsSchema,
  UpdateContactResponseSuccessSchema,
  RemoveContactResponseSuccessSchema,
  ListContactsResponseSuccessSchema,
  CreateContactImportResponseSuccessSchema,
  GetContactImportResponseSuccessSchema,
  ListContactImportsResponseSuccessSchema,
  AddContactToSegmentResponseSuccessSchema,
  ListContactSegmentsResponseSuccessSchema,
  RemoveContactFromSegmentResponseSuccessSchema,
  GetContactTopicsResponseSuccessSchema,
  UpdateContactTopicsOptionsSchema,
  UpdateContactTopicsResponseSuccessSchema,
} from '../components'

export const contactsHandler = new Hono()
  .get(
    '/contacts',
    describeRoute({
      operationId: 'contacts/list',
      tags: ['Contacts'],
      summary: 'Retrieve a list of contacts',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListContactsResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts',
    describeRoute({
      operationId: 'contacts/create',
      tags: ['Contacts'],
      summary: 'Create a new contact',
      responses: {
        '201': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateContactResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateContactOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/imports',
    describeRoute({
      operationId: 'contacts/list-imports',
      tags: ['Contacts'],
      summary: 'Retrieve a list of contact imports',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListContactImportsResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Literals(['queued', 'in_progress', 'completed', 'failed']),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/imports',
    describeRoute({
      operationId: 'contacts/create-import',
      tags: ['Contacts'],
      summary: 'Create a contact import',
      responses: {
        '201': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateContactImportResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File).annotate({
            description: 'CSV file to import. Maximum size is 50MB.',
          }),
          column_map: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON-encoded object mapping contact fields and custom property keys to CSV column names. Supports `email`, `first_name`, `last_name`, `unsubscribed`, and `properties`. Custom property mappings can include `type` as `string`, `number`, or `boolean`; defaults to `string`.',
              jsonSchemaExamples: [
                '{"email":"Email","first_name":"First Name","last_name":"Last Name","unsubscribed":"Unsubscribed","properties":{"plan":{"column":"Plan","type":"string"}}}',
              ],
            }),
          ),
          on_conflict: Schema.Literals(['upsert', 'skip'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('skip')))
            .annotate({
              description: 'Strategy to use when an imported contact already exists.',
              jsonSchemaExamples: ['skip'],
            }),
          segments: Schema.optionalKey(
            Schema.String.annotate({
              description: 'JSON-encoded array of segments to add imported contacts to.',
              jsonSchemaExamples: ['[{"id":"78261eea-8f8b-4381-83c6-79fa7120f1cf"}]'],
            }),
          ),
          topics: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON-encoded array of topic subscriptions to apply to imported contacts. Each `subscription` must be `opt_in` or `opt_out`.',
              jsonSchemaExamples: [
                '[{"id":"b6d24b8e-af0b-4c3c-be0c-359bbd97381e","subscription":"opt_in"}]',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/imports/:id',
    describeRoute({
      operationId: 'contacts/get-import',
      tags: ['Contacts'],
      summary: 'Retrieve a single contact import',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetContactImportResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:id',
    describeRoute({
      operationId: 'contacts/get',
      tags: ['Contacts'],
      summary: 'Retrieve a single contact by ID or email',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetContactResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/:id',
    describeRoute({
      operationId: 'contacts/remove',
      tags: ['Contacts'],
      summary: 'Remove an existing contact by ID or email',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RemoveContactResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contacts/:id',
    describeRoute({
      operationId: 'contacts/update',
      tags: ['Contacts'],
      summary: 'Update a single contact by ID or email',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateContactResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateContactOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:contact_id/segments',
    describeRoute({
      operationId: 'contacts/list-segments',
      tags: ['Contacts'],
      summary: 'Retrieve a list of segments for a contact',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListContactSegmentsResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/:contact_id/segments/:segment_id',
    describeRoute({
      operationId: 'contacts/add-segment',
      tags: ['Contacts'],
      summary: 'Add a contact to a segment',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AddContactToSegmentResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ contact_id: Schema.String, segment_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/:contact_id/segments/:segment_id',
    describeRoute({
      operationId: 'contacts/remove-segment',
      tags: ['Contacts'],
      summary: 'Remove a contact from a segment',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(RemoveContactFromSegmentResponseSuccessSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ contact_id: Schema.String, segment_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:contact_id/topics',
    describeRoute({
      operationId: 'contacts/list-topics',
      tags: ['Contacts'],
      summary: 'Retrieve topics for a contact',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetContactTopicsResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contacts/:contact_id/topics',
    describeRoute({
      operationId: 'contacts/update-topics',
      tags: ['Contacts'],
      summary: 'Update topics for a contact',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateContactTopicsResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateContactTopicsOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
