import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(ContactAssignmentSchema),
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
      z.object({
        id: z.string().exactOptional(),
        content_type_id: z.string().exactOptional(),
        object_id: z.string().exactOptional(),
        priority: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        content_type: z.string().exactOptional(),
        contact_id: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        content_type_id__n: z.string().exactOptional(),
        object_id__n: z.string().exactOptional(),
        object_id__lte: z.string().exactOptional(),
        object_id__lt: z.string().exactOptional(),
        object_id__gte: z.string().exactOptional(),
        object_id__gt: z.string().exactOptional(),
        priority__n: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        content_type__n: z.string().exactOptional(),
        contact_id__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(ContactGroupSchema),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        parent: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        slug__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        parent_id__n: z.string().exactOptional(),
        parent__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(ContactRoleSchema),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        slug__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(ContactSchema),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        title: z.string().exactOptional(),
        phone: z.string().exactOptional(),
        email: z.string().exactOptional(),
        address: z.string().exactOptional(),
        link: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        title__n: z.string().exactOptional(),
        title__ic: z.string().exactOptional(),
        title__nic: z.string().exactOptional(),
        title__iew: z.string().exactOptional(),
        title__niew: z.string().exactOptional(),
        title__isw: z.string().exactOptional(),
        title__nisw: z.string().exactOptional(),
        title__ie: z.string().exactOptional(),
        title__nie: z.string().exactOptional(),
        title__empty: z.string().exactOptional(),
        phone__n: z.string().exactOptional(),
        phone__ic: z.string().exactOptional(),
        phone__nic: z.string().exactOptional(),
        phone__iew: z.string().exactOptional(),
        phone__niew: z.string().exactOptional(),
        phone__isw: z.string().exactOptional(),
        phone__nisw: z.string().exactOptional(),
        phone__ie: z.string().exactOptional(),
        phone__nie: z.string().exactOptional(),
        phone__empty: z.string().exactOptional(),
        email__n: z.string().exactOptional(),
        email__ic: z.string().exactOptional(),
        email__nic: z.string().exactOptional(),
        email__iew: z.string().exactOptional(),
        email__niew: z.string().exactOptional(),
        email__isw: z.string().exactOptional(),
        email__nisw: z.string().exactOptional(),
        email__ie: z.string().exactOptional(),
        email__nie: z.string().exactOptional(),
        email__empty: z.string().exactOptional(),
        address__n: z.string().exactOptional(),
        address__ic: z.string().exactOptional(),
        address__nic: z.string().exactOptional(),
        address__iew: z.string().exactOptional(),
        address__niew: z.string().exactOptional(),
        address__isw: z.string().exactOptional(),
        address__nisw: z.string().exactOptional(),
        address__ie: z.string().exactOptional(),
        address__nie: z.string().exactOptional(),
        address__empty: z.string().exactOptional(),
        link__n: z.string().exactOptional(),
        link__ic: z.string().exactOptional(),
        link__nic: z.string().exactOptional(),
        link__iew: z.string().exactOptional(),
        link__niew: z.string().exactOptional(),
        link__isw: z.string().exactOptional(),
        link__nisw: z.string().exactOptional(),
        link__ie: z.string().exactOptional(),
        link__nie: z.string().exactOptional(),
        link__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(TenantGroupSchema),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        parent: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        slug__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        parent_id__n: z.string().exactOptional(),
        parent__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(TenantSchema),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        slug__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableTenantSchema),
    (c) => { throw new Error('Not implemented') },
  )
