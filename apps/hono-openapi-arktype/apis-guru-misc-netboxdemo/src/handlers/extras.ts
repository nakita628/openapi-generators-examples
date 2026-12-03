import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConfigContextSchema,
  ExportTemplateSchema,
  GraphSchema,
  ImageAttachmentSchema,
  ObjectChangeSchema,
  TagSchema,
  WritableConfigContextSchema,
  WritableExportTemplateSchema,
} from '../components'

export const extrasHandler = new Hono()
  .get(
    '/extras/_custom_field_choices/',
    describeRoute({
      description: '',
      operationId: 'extras__custom_field_choices_list',
      responses: { '200': { description: '' } },
      tags: ['extras'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/_custom_field_choices/:id/',
    describeRoute({
      description: '',
      operationId: 'extras__custom_field_choices_read',
      responses: { '200': { description: '' } },
      tags: ['extras'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/config-contexts/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'extras_config-contexts_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ConfigContextSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'name?': 'string',
        'is_active?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'role_id?': 'string',
        'role?': 'string',
        'platform_id?': 'string',
        'platform?': 'string',
        'cluster_group_id?': 'string',
        'cluster_group?': 'string',
        'cluster_id?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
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
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'role_id__n?': 'string',
        'role__n?': 'string',
        'platform_id__n?': 'string',
        'platform__n?': 'string',
        'cluster_group_id__n?': 'string',
        'cluster_group__n?': 'string',
        'cluster_id__n?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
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
    '/extras/config-contexts/',
    describeRoute({
      description: '',
      operationId: 'extras_config-contexts_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ConfigContextSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', WritableConfigContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/config-contexts/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'extras_config-contexts_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConfigContextSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    '/extras/config-contexts/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_config-contexts_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConfigContextSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', WritableConfigContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/config-contexts/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_config-contexts_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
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
    '/extras/config-contexts/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_config-contexts_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConfigContextSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', WritableConfigContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/export-templates/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'extras_export-templates_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ExportTemplateSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'content_type?': 'string',
        'name?': 'string',
        'template_language?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'content_type__n?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'template_language__n?': 'string',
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
    '/extras/export-templates/',
    describeRoute({
      description: '',
      operationId: 'extras_export-templates_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ExportTemplateSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', WritableExportTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/export-templates/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'extras_export-templates_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExportTemplateSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    '/extras/export-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_export-templates_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExportTemplateSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', WritableExportTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/export-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_export-templates_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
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
    '/extras/export-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_export-templates_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExportTemplateSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', WritableExportTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/graphs/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'extras_graphs_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(GraphSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'type?': 'string',
        'name?': 'string',
        'template_language?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'type__n?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'template_language__n?': 'string',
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
    '/extras/graphs/',
    describeRoute({
      description: '',
      operationId: 'extras_graphs_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(GraphSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', GraphSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/graphs/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'extras_graphs_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GraphSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    '/extras/graphs/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_graphs_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GraphSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', GraphSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/graphs/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_graphs_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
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
    '/extras/graphs/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_graphs_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GraphSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', GraphSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/image-attachments/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'extras_image-attachments_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ImageAttachmentSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator(
      'query',
      type({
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
    '/extras/image-attachments/',
    describeRoute({
      description: '',
      operationId: 'extras_image-attachments_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ImageAttachmentSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', ImageAttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/image-attachments/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'extras_image-attachments_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ImageAttachmentSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    '/extras/image-attachments/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_image-attachments_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ImageAttachmentSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', ImageAttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/image-attachments/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_image-attachments_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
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
    '/extras/image-attachments/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_image-attachments_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ImageAttachmentSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', ImageAttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/object-changes/',
    describeRoute({
      description: 'Retrieve a list of recent changes.',
      operationId: 'extras_object-changes_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ObjectChangeSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'user?': 'string',
        'user_name?': 'string',
        'request_id?': 'string',
        'action?': 'string',
        'changed_object_type?': 'string',
        'changed_object_id?': 'string',
        'object_repr?': 'string',
        'q?': 'string',
        'time?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'user__n?': 'string',
        'user_name__n?': 'string',
        'user_name__ic?': 'string',
        'user_name__nic?': 'string',
        'user_name__iew?': 'string',
        'user_name__niew?': 'string',
        'user_name__isw?': 'string',
        'user_name__nisw?': 'string',
        'user_name__ie?': 'string',
        'user_name__nie?': 'string',
        'action__n?': 'string',
        'changed_object_type__n?': 'string',
        'changed_object_id__n?': 'string',
        'changed_object_id__lte?': 'string',
        'changed_object_id__lt?': 'string',
        'changed_object_id__gte?': 'string',
        'changed_object_id__gt?': 'string',
        'object_repr__n?': 'string',
        'object_repr__ic?': 'string',
        'object_repr__nic?': 'string',
        'object_repr__iew?': 'string',
        'object_repr__niew?': 'string',
        'object_repr__isw?': 'string',
        'object_repr__nisw?': 'string',
        'object_repr__ie?': 'string',
        'object_repr__nie?': 'string',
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
  .get(
    '/extras/object-changes/:id/',
    describeRoute({
      description: 'Retrieve a list of recent changes.',
      operationId: 'extras_object-changes_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectChangeSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
  .get(
    '/extras/reports/',
    describeRoute({
      description:
        'Compile all reports and their related results (if any). Result data is deferred in the list view.',
      operationId: 'extras_reports_list',
      responses: { '200': { description: '' } },
      tags: ['extras'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/reports/:id/',
    describeRoute({
      description: 'Retrieve a single Report identified as "<module>.<report>".',
      operationId: 'extras_reports_read',
      responses: { '200': { description: '' } },
      tags: ['extras'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extras/reports/:id/run/',
    describeRoute({
      description:
        'Run a Report and create a new ReportResult, overwriting any previous result for the Report.',
      operationId: 'extras_reports_run',
      responses: { '201': { description: '' } },
      tags: ['extras'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/scripts/',
    describeRoute({
      description: '',
      operationId: 'extras_scripts_list',
      responses: { '200': { description: '' } },
      tags: ['extras'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/scripts/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_scripts_read',
      responses: { '200': { description: '' } },
      tags: ['extras'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/tags/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'extras_tags_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(TagSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'color?': 'string',
        'q?': 'string',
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
        'color__n?': 'string',
        'color__ic?': 'string',
        'color__nic?': 'string',
        'color__iew?': 'string',
        'color__niew?': 'string',
        'color__isw?': 'string',
        'color__nisw?': 'string',
        'color__ie?': 'string',
        'color__nie?': 'string',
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
    '/extras/tags/',
    describeRoute({
      description: '',
      operationId: 'extras_tags_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/tags/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'extras_tags_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    '/extras/tags/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_tags_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/tags/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_tags_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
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
    '/extras/tags/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_tags_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
