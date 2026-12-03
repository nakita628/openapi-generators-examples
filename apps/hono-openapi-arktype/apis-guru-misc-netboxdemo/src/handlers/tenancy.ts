import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TenantSchema,
  TenantGroupSchema,
  WritableTenantSchema,
  WritableTenantGroupSchema,
} from '../components'

export const tenancyHandler = new Hono()
  .get(
    '/tenancy/tenant-groups/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
        'q?': 'string',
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
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'parent_id__n?': 'string',
        'parent__n?': 'string',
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
  .get(
    '/tenancy/tenant-groups/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
      description: 'Call to super to allow for caching',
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
        'created?': 'string',
        'created__gte?': 'string',
        'created__lte?': 'string',
        'last_updated?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__lte?': 'string',
        'q?': 'string',
        'group_id?': 'string',
        'group?': 'string',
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
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'group_id__n?': 'string',
        'group__n?': 'string',
        'tag__n?': 'string',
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
  .get(
    '/tenancy/tenants/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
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
