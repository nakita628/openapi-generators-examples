import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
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
      z.object({
        status: z.enum(['queued', 'in_progress', 'completed', 'failed']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ contact_id: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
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
    validator('param', z.object({ contact_id: z.string(), segment_id: z.string() })),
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
    validator('param', z.object({ contact_id: z.string(), segment_id: z.string() })),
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
    validator('param', z.object({ contact_id: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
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
    validator('param', z.object({ contact_id: z.string() })),
    validator('json', UpdateContactTopicsOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
