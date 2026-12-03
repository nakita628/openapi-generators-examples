import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ContactAssignmentSchema).array(),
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
      type({
        'id?': 'string',
        'content_type_id?': 'string',
        'object_id?': 'string',
        'priority?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'content_type?': 'string',
        'contact_id?': 'string',
        'role_id?': 'string',
        'role?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'content_type_id__n?': 'string',
        'object_id__n?': 'string',
        'object_id__lte?': 'string',
        'object_id__lt?': 'string',
        'object_id__gte?': 'string',
        'object_id__gt?': 'string',
        'priority__n?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'content_type__n?': 'string',
        'contact_id__n?': 'string',
        'role_id__n?': 'string',
        'role__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ContactGroupSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'parent_id?': 'string',
        'parent?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'slug__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'parent_id__n?': 'string',
        'parent__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ContactRoleSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'slug__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ContactSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'title?': 'string',
        'phone?': 'string',
        'email?': 'string',
        'address?': 'string',
        'link?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'group_id?': 'string',
        'group?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'title__n?': 'string',
        'title__ic?': 'string',
        'title__nic?': 'string',
        'title__iew?': 'string',
        'title__niew?': 'string',
        'title__isw?': 'string',
        'title__nisw?': 'string',
        'title__ie?': 'string',
        'title__nie?': 'string',
        'title__empty?': 'string',
        'phone__n?': 'string',
        'phone__ic?': 'string',
        'phone__nic?': 'string',
        'phone__iew?': 'string',
        'phone__niew?': 'string',
        'phone__isw?': 'string',
        'phone__nisw?': 'string',
        'phone__ie?': 'string',
        'phone__nie?': 'string',
        'phone__empty?': 'string',
        'email__n?': 'string',
        'email__ic?': 'string',
        'email__nic?': 'string',
        'email__iew?': 'string',
        'email__niew?': 'string',
        'email__isw?': 'string',
        'email__nisw?': 'string',
        'email__ie?': 'string',
        'email__nie?': 'string',
        'email__empty?': 'string',
        'address__n?': 'string',
        'address__ic?': 'string',
        'address__nic?': 'string',
        'address__iew?': 'string',
        'address__niew?': 'string',
        'address__isw?': 'string',
        'address__nisw?': 'string',
        'address__ie?': 'string',
        'address__nie?': 'string',
        'address__empty?': 'string',
        'link__n?': 'string',
        'link__ic?': 'string',
        'link__nic?': 'string',
        'link__iew?': 'string',
        'link__niew?': 'string',
        'link__isw?': 'string',
        'link__nisw?': 'string',
        'link__ie?': 'string',
        'link__nie?': 'string',
        'link__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'group_id__n?': 'string',
        'group__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(TenantGroupSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'parent_id?': 'string',
        'parent?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'slug__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'parent_id__n?': 'string',
        'parent__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(TenantSchema).array(),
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
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'contact?': 'string',
        'contact_role?': 'string',
        'contact_group?': 'string',
        'group_id?': 'string',
        'group?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'slug__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'contact__n?': 'string',
        'contact_role__n?': 'string',
        'contact_group__n?': 'string',
        'group_id__n?': 'string',
        'group__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableTenantSchema),
    (c) => { throw new Error('Not implemented') },
  )
