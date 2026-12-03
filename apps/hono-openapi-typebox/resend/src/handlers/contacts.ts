import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateContactOptionsSchema,
  CreateContactResponseSuccessSchema,
  GetContactResponseSuccessSchema,
  UpdateContactOptionsSchema,
  UpdateContactResponseSuccessSchema,
  RemoveContactResponseSuccessSchema,
  ListContactsResponseSuccessSchema,
  CreateContactImportOptionsSchema,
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(ListContactsResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(Type.String()),
          before: Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(CreateContactResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateContactOptionsSchema)),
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
              schema: resolver(toStandardSchemaV1(ListContactImportsResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(
            Type.Union([
              Type.Literal('queued'),
              Type.Literal('in_progress'),
              Type.Literal('completed'),
              Type.Literal('failed'),
            ]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(Type.String()),
          before: Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(CreateContactImportResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('form', toStandardSchemaV1(CreateContactImportOptionsSchema)),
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
              schema: resolver(toStandardSchemaV1(GetContactImportResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
              schema: resolver(toStandardSchemaV1(GetContactResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(RemoveContactResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(UpdateContactResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateContactOptionsSchema)),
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
              schema: resolver(toStandardSchemaV1(ListContactSegmentsResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ contact_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(Type.String()),
          before: Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(AddContactToSegmentResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ contact_id: Type.String(), segment_id: Type.String() })),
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
              schema: resolver(toStandardSchemaV1(RemoveContactFromSegmentResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ contact_id: Type.String(), segment_id: Type.String() })),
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
              schema: resolver(toStandardSchemaV1(GetContactTopicsResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ contact_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(Type.String()),
          before: Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(UpdateContactTopicsResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ contact_id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateContactTopicsOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
