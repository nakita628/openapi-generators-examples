import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ContactSchema,
  ContactAssignmentSchema,
  ContactGroupSchema,
  ContactRoleSchema,
  TenantSchema,
  TenantGroupSchema,
  WritableContactSchema,
  WritableContactAssignmentSchema,
  WritableContactGroupSchema,
  WritableTenantSchema,
  WritableTenantGroupSchema,
} from '../components'

export const tenancyHandler = new Hono()
  .get(
    '/tenancy/contact-assignments/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-assignments_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ContactAssignmentSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.string(),
          content_type_id: v.string(),
          object_id: v.string(),
          priority: v.string(),
          created: v.string(),
          last_updated: v.string(),
          content_type: v.string(),
          contact_id: v.string(),
          role_id: v.string(),
          role: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          content_type_id__n: v.string(),
          object_id__n: v.string(),
          object_id__lte: v.string(),
          object_id__lt: v.string(),
          object_id__gte: v.string(),
          object_id__gt: v.string(),
          priority__n: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          content_type__n: v.string(),
          contact_id__n: v.string(),
          role_id__n: v.string(),
          role__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tenancy/contact-assignments/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-assignments_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactAssignmentSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', WritableContactAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tenancy/contact-assignments/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-assignments_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ContactAssignmentSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', WritableContactAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tenancy/contact-assignments/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-assignments_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['tenancy'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tenancy/contact-assignments/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-assignments_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactAssignmentSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', WritableContactAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenancy/contact-assignments/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-assignments_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactAssignmentSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tenancy/contact-assignments/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-assignments_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactAssignmentSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', WritableContactAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tenancy/contact-assignments/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-assignments_delete',
      responses: { '204': { description: '' } },
      tags: ['tenancy'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tenancy/contact-assignments/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-assignments_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactAssignmentSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', WritableContactAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenancy/contact-groups/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-groups_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ContactGroupSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          parent_id: v.string(),
          parent: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          parent_id__n: v.string(),
          parent__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tenancy/contact-groups/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-groups_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactGroupSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', WritableContactGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tenancy/contact-groups/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-groups_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ContactGroupSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', WritableContactGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tenancy/contact-groups/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-groups_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['tenancy'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tenancy/contact-groups/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-groups_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactGroupSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', WritableContactGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenancy/contact-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-groups_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactGroupSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tenancy/contact-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-groups_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactGroupSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', WritableContactGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tenancy/contact-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-groups_delete',
      responses: { '204': { description: '' } },
      tags: ['tenancy'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tenancy/contact-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-groups_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactGroupSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', WritableContactGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenancy/contact-roles/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-roles_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ContactRoleSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tenancy/contact-roles/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-roles_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactRoleSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', ContactRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tenancy/contact-roles/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-roles_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ContactRoleSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', ContactRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tenancy/contact-roles/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-roles_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['tenancy'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tenancy/contact-roles/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-roles_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactRoleSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', ContactRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenancy/contact-roles/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-roles_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactRoleSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tenancy/contact-roles/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-roles_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactRoleSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', ContactRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tenancy/contact-roles/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-roles_delete',
      responses: { '204': { description: '' } },
      tags: ['tenancy'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tenancy/contact-roles/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contact-roles_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactRoleSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', ContactRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenancy/contacts/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contacts_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ContactSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          title: v.string(),
          phone: v.string(),
          email: v.string(),
          address: v.string(),
          link: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          group_id: v.string(),
          group: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          title__n: v.string(),
          title__ic: v.string(),
          title__nic: v.string(),
          title__iew: v.string(),
          title__niew: v.string(),
          title__isw: v.string(),
          title__nisw: v.string(),
          title__ie: v.string(),
          title__nie: v.string(),
          title__empty: v.string(),
          phone__n: v.string(),
          phone__ic: v.string(),
          phone__nic: v.string(),
          phone__iew: v.string(),
          phone__niew: v.string(),
          phone__isw: v.string(),
          phone__nisw: v.string(),
          phone__ie: v.string(),
          phone__nie: v.string(),
          phone__empty: v.string(),
          email__n: v.string(),
          email__ic: v.string(),
          email__nic: v.string(),
          email__iew: v.string(),
          email__niew: v.string(),
          email__isw: v.string(),
          email__nisw: v.string(),
          email__ie: v.string(),
          email__nie: v.string(),
          email__empty: v.string(),
          address__n: v.string(),
          address__ic: v.string(),
          address__nic: v.string(),
          address__iew: v.string(),
          address__niew: v.string(),
          address__isw: v.string(),
          address__nisw: v.string(),
          address__ie: v.string(),
          address__nie: v.string(),
          address__empty: v.string(),
          link__n: v.string(),
          link__ic: v.string(),
          link__nic: v.string(),
          link__iew: v.string(),
          link__niew: v.string(),
          link__isw: v.string(),
          link__nisw: v.string(),
          link__ie: v.string(),
          link__nie: v.string(),
          link__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          group_id__n: v.string(),
          group__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tenancy/contacts/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contacts_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', WritableContactSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tenancy/contacts/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contacts_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ContactSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', WritableContactSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tenancy/contacts/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contacts_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['tenancy'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tenancy/contacts/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contacts_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', WritableContactSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenancy/contacts/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contacts_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tenancy/contacts/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contacts_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', WritableContactSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tenancy/contacts/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contacts_delete',
      responses: { '204': { description: '' } },
      tags: ['tenancy'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tenancy/contacts/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_contacts_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', WritableContactSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenancy/tenant-groups/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenant-groups_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(TenantGroupSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          parent_id: v.string(),
          parent: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          parent_id__n: v.string(),
          parent__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tenancy/tenant-groups/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenant-groups_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TenantGroupSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', WritableTenantGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tenancy/tenant-groups/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenant-groups_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TenantGroupSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', WritableTenantGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tenancy/tenant-groups/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenant-groups_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['tenancy'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tenancy/tenant-groups/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenant-groups_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TenantGroupSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', WritableTenantGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenancy/tenant-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenant-groups_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TenantGroupSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tenancy/tenant-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenant-groups_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TenantGroupSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', WritableTenantGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tenancy/tenant-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenant-groups_delete',
      responses: { '204': { description: '' } },
      tags: ['tenancy'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tenancy/tenant-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenant-groups_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TenantGroupSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', WritableTenantGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenancy/tenants/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenants_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(TenantSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          contact: v.string(),
          contact_role: v.string(),
          contact_group: v.string(),
          group_id: v.string(),
          group: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          contact__n: v.string(),
          contact_role__n: v.string(),
          contact_group__n: v.string(),
          group_id__n: v.string(),
          group__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tenancy/tenants/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenants_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TenantSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', WritableTenantSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tenancy/tenants/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenants_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TenantSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', WritableTenantSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tenancy/tenants/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenants_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['tenancy'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tenancy/tenants/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenants_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TenantSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator('json', WritableTenantSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenancy/tenants/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenants_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TenantSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tenancy/tenants/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenants_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TenantSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', WritableTenantSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tenancy/tenants/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenants_delete',
      responses: { '204': { description: '' } },
      tags: ['tenancy'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tenancy/tenants/:id/',
    describeRoute({
      description: '',
      operationId: 'tenancy_tenants_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TenantSchema) } },
          description: '',
        },
      },
      tags: ['tenancy'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', WritableTenantSchema),
    (c) => { throw new Error('Not implemented') },
  )
