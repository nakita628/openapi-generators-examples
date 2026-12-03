import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(ListContactsResponseSuccessSchema) } },
        },
      },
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
        'after?': 'string',
        'before?': 'string',
      }),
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
          content: { 'application/json': { schema: resolver(CreateContactResponseSuccessSchema) } },
        },
      },
    }),
    validator('json', CreateContactOptionsSchema),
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
            'application/json': { schema: resolver(ListContactImportsResponseSuccessSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'status?': "'queued' | 'in_progress' | 'completed' | 'failed'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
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
            'application/json': { schema: resolver(CreateContactImportResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('form', CreateContactImportOptionsSchema),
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
            'application/json': { schema: resolver(GetContactImportResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(GetContactResponseSuccessSchema) } },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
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
          content: { 'application/json': { schema: resolver(RemoveContactResponseSuccessSchema) } },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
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
          content: { 'application/json': { schema: resolver(UpdateContactResponseSuccessSchema) } },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', UpdateContactOptionsSchema),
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
            'application/json': { schema: resolver(ListContactSegmentsResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('param', type({ contact_id: 'string' })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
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
            'application/json': { schema: resolver(AddContactToSegmentResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('param', type({ contact_id: 'string', segment_id: 'string' })),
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
            'application/json': { schema: resolver(RemoveContactFromSegmentResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('param', type({ contact_id: 'string', segment_id: 'string' })),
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
            'application/json': { schema: resolver(GetContactTopicsResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('param', type({ contact_id: 'string' })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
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
            'application/json': { schema: resolver(UpdateContactTopicsResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('param', type({ contact_id: 'string' })),
    validator('json', UpdateContactTopicsOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
