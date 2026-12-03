import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConfigContextSchema,
  ContentTypeSchema,
  CustomFieldSchema,
  CustomLinkSchema,
  ExportTemplateSchema,
  ImageAttachmentSchema,
  JobResultSchema,
  JournalEntrySchema,
  ObjectChangeSchema,
  SavedFilterSchema,
  TagSchema,
  WebhookSchema,
  WritableConfigContextSchema,
  WritableCustomFieldSchema,
  WritableJournalEntrySchema,
} from '../components'

export const extrasHandler = new Hono()
  .get(
    '/extras/config-contexts/',
    describeRoute({
      description: '',
      operationId: 'extras_config-contexts_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ConfigContextSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          is_active: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group: v.string(),
          site_group_id: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          location: v.string(),
          device_type_id: v.string(),
          role_id: v.string(),
          role: v.string(),
          platform_id: v.string(),
          platform: v.string(),
          cluster_type_id: v.string(),
          cluster_type: v.string(),
          cluster_group_id: v.string(),
          cluster_group: v.string(),
          cluster_id: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          tag_id: v.string(),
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
          region_id__n: v.string(),
          region__n: v.string(),
          site_group__n: v.string(),
          site_group_id__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          device_type_id__n: v.string(),
          role_id__n: v.string(),
          role__n: v.string(),
          platform_id__n: v.string(),
          platform__n: v.string(),
          cluster_type_id__n: v.string(),
          cluster_type__n: v.string(),
          cluster_group_id__n: v.string(),
          cluster_group__n: v.string(),
          cluster_id__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          tag_id__n: v.string(),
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
    '/extras/config-contexts/',
    describeRoute({
      description: '',
      operationId: 'extras_config-contexts_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConfigContextSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', WritableConfigContextSchema),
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
  .delete(
    '/extras/config-contexts/',
    describeRoute({
      description: '',
      operationId: 'extras_config-contexts_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/config-contexts/',
    describeRoute({
      description: '',
      operationId: 'extras_config-contexts_bulk_partial_update',
      responses: {
        '200': {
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
      description: '',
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
    validator('json', WritableConfigContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/content-types/',
    describeRoute({
      description:
        'Read-only list of ContentTypes. Limit results to ContentTypes pertinent to NetBox objects.',
      operationId: 'extras_content-types_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ContentTypeSchema),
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
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          app_label: v.string(),
          model: v.string(),
          q: v.string(),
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
  .get(
    '/extras/content-types/:id/',
    describeRoute({
      description:
        'Read-only list of ContentTypes. Limit results to ContentTypes pertinent to NetBox objects.',
      operationId: 'extras_content-types_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContentTypeSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
  .get(
    '/extras/custom-fields/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-fields_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(CustomFieldSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          content_types: v.string(),
          name: v.string(),
          group_name: v.string(),
          required: v.string(),
          search_weight: v.string(),
          filter_logic: v.string(),
          ui_visibility: v.string(),
          weight: v.string(),
          description: v.string(),
          q: v.string(),
          type: v.string(),
          content_type_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          content_types__n: v.string(),
          content_types__ic: v.string(),
          content_types__nic: v.string(),
          content_types__iew: v.string(),
          content_types__niew: v.string(),
          content_types__isw: v.string(),
          content_types__nisw: v.string(),
          content_types__ie: v.string(),
          content_types__nie: v.string(),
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
          group_name__n: v.string(),
          group_name__ic: v.string(),
          group_name__nic: v.string(),
          group_name__iew: v.string(),
          group_name__niew: v.string(),
          group_name__isw: v.string(),
          group_name__nisw: v.string(),
          group_name__ie: v.string(),
          group_name__nie: v.string(),
          group_name__empty: v.string(),
          search_weight__n: v.string(),
          search_weight__lte: v.string(),
          search_weight__lt: v.string(),
          search_weight__gte: v.string(),
          search_weight__gt: v.string(),
          filter_logic__n: v.string(),
          ui_visibility__n: v.string(),
          weight__n: v.string(),
          weight__lte: v.string(),
          weight__lt: v.string(),
          weight__gte: v.string(),
          weight__gt: v.string(),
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
          type__n: v.string(),
          content_type_id__n: v.string(),
          content_type_id__lte: v.string(),
          content_type_id__lt: v.string(),
          content_type_id__gte: v.string(),
          content_type_id__gt: v.string(),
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
    '/extras/custom-fields/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-fields_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomFieldSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', WritableCustomFieldSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extras/custom-fields/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-fields_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CustomFieldSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', WritableCustomFieldSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/custom-fields/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-fields_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/custom-fields/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-fields_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomFieldSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', WritableCustomFieldSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/custom-fields/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-fields_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomFieldSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    '/extras/custom-fields/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-fields_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomFieldSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', WritableCustomFieldSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/custom-fields/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-fields_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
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
    '/extras/custom-fields/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-fields_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomFieldSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', WritableCustomFieldSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/custom-links/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-links_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(CustomLinkSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          content_types: v.string(),
          name: v.string(),
          enabled: v.string(),
          link_text: v.string(),
          link_url: v.string(),
          weight: v.string(),
          group_name: v.string(),
          new_window: v.string(),
          q: v.string(),
          content_type_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          content_types__n: v.string(),
          content_types__ic: v.string(),
          content_types__nic: v.string(),
          content_types__iew: v.string(),
          content_types__niew: v.string(),
          content_types__isw: v.string(),
          content_types__nisw: v.string(),
          content_types__ie: v.string(),
          content_types__nie: v.string(),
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
          link_text__n: v.string(),
          link_text__ic: v.string(),
          link_text__nic: v.string(),
          link_text__iew: v.string(),
          link_text__niew: v.string(),
          link_text__isw: v.string(),
          link_text__nisw: v.string(),
          link_text__ie: v.string(),
          link_text__nie: v.string(),
          link_url__n: v.string(),
          link_url__ic: v.string(),
          link_url__nic: v.string(),
          link_url__iew: v.string(),
          link_url__niew: v.string(),
          link_url__isw: v.string(),
          link_url__nisw: v.string(),
          link_url__ie: v.string(),
          link_url__nie: v.string(),
          weight__n: v.string(),
          weight__lte: v.string(),
          weight__lt: v.string(),
          weight__gte: v.string(),
          weight__gt: v.string(),
          group_name__n: v.string(),
          group_name__ic: v.string(),
          group_name__nic: v.string(),
          group_name__iew: v.string(),
          group_name__niew: v.string(),
          group_name__isw: v.string(),
          group_name__nisw: v.string(),
          group_name__ie: v.string(),
          group_name__nie: v.string(),
          group_name__empty: v.string(),
          content_type_id__n: v.string(),
          content_type_id__lte: v.string(),
          content_type_id__lt: v.string(),
          content_type_id__gte: v.string(),
          content_type_id__gt: v.string(),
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
    '/extras/custom-links/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-links_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomLinkSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', CustomLinkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extras/custom-links/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-links_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CustomLinkSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', CustomLinkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/custom-links/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-links_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/custom-links/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-links_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomLinkSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', CustomLinkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/custom-links/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-links_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomLinkSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    '/extras/custom-links/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-links_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomLinkSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', CustomLinkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/custom-links/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-links_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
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
    '/extras/custom-links/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-links_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomLinkSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', CustomLinkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/export-templates/',
    describeRoute({
      description: '',
      operationId: 'extras_export-templates_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ExportTemplateSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          content_types: v.string(),
          name: v.string(),
          description: v.string(),
          q: v.string(),
          content_type_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          content_types__n: v.string(),
          content_types__ic: v.string(),
          content_types__nic: v.string(),
          content_types__iew: v.string(),
          content_types__niew: v.string(),
          content_types__isw: v.string(),
          content_types__nisw: v.string(),
          content_types__ie: v.string(),
          content_types__nie: v.string(),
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
          content_type_id__n: v.string(),
          content_type_id__lte: v.string(),
          content_type_id__lt: v.string(),
          content_type_id__gte: v.string(),
          content_type_id__gt: v.string(),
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
    '/extras/export-templates/',
    describeRoute({
      description: '',
      operationId: 'extras_export-templates_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExportTemplateSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', ExportTemplateSchema),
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
    validator('json', ExportTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/export-templates/',
    describeRoute({
      description: '',
      operationId: 'extras_export-templates_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/export-templates/',
    describeRoute({
      description: '',
      operationId: 'extras_export-templates_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExportTemplateSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', ExportTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/export-templates/:id/',
    describeRoute({
      description: '',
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
    validator('json', ExportTemplateSchema),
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
    validator('json', ExportTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/image-attachments/',
    describeRoute({
      description: '',
      operationId: 'extras_image-attachments_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ImageAttachmentSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          content_type_id: v.string(),
          object_id: v.string(),
          name: v.string(),
          q: v.string(),
          created: v.string(),
          content_type: v.string(),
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
          content_type__n: v.string(),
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
    '/extras/image-attachments/',
    describeRoute({
      description: '',
      operationId: 'extras_image-attachments_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ImageAttachmentSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', ImageAttachmentSchema),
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
  .delete(
    '/extras/image-attachments/',
    describeRoute({
      description: '',
      operationId: 'extras_image-attachments_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/image-attachments/',
    describeRoute({
      description: '',
      operationId: 'extras_image-attachments_bulk_partial_update',
      responses: {
        '200': {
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
      description: '',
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
    validator('json', ImageAttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/job-results/',
    describeRoute({
      description: 'Retrieve a list of job results',
      operationId: 'extras_job-results_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(JobResultSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          interval: v.string(),
          status: v.string(),
          user: v.string(),
          obj_type: v.string(),
          name: v.string(),
          q: v.string(),
          created: v.string(),
          created__before: v.string(),
          created__after: v.string(),
          scheduled: v.string(),
          scheduled__before: v.string(),
          scheduled__after: v.string(),
          started: v.string(),
          started__before: v.string(),
          started__after: v.string(),
          completed: v.string(),
          completed__before: v.string(),
          completed__after: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          interval__n: v.string(),
          interval__lte: v.string(),
          interval__lt: v.string(),
          interval__gte: v.string(),
          interval__gt: v.string(),
          status__n: v.string(),
          user__n: v.string(),
          obj_type__n: v.string(),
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
  .get(
    '/extras/job-results/:id/',
    describeRoute({
      description: 'Retrieve a list of job results',
      operationId: 'extras_job-results_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JobResultSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
  .get(
    '/extras/journal-entries/',
    describeRoute({
      description: '',
      operationId: 'extras_journal-entries_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(JournalEntrySchema),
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
      v.partial(
        v.object({
          id: v.string(),
          assigned_object_type_id: v.string(),
          assigned_object_id: v.string(),
          created: v.string(),
          kind: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          assigned_object_type: v.string(),
          created_by_id: v.string(),
          created_by: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          assigned_object_type_id__n: v.string(),
          assigned_object_id__n: v.string(),
          assigned_object_id__lte: v.string(),
          assigned_object_id__lt: v.string(),
          assigned_object_id__gte: v.string(),
          assigned_object_id__gt: v.string(),
          kind__n: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          assigned_object_type__n: v.string(),
          created_by_id__n: v.string(),
          created_by__n: v.string(),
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
    '/extras/journal-entries/',
    describeRoute({
      description: '',
      operationId: 'extras_journal-entries_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JournalEntrySchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', WritableJournalEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extras/journal-entries/',
    describeRoute({
      description: '',
      operationId: 'extras_journal-entries_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(JournalEntrySchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', WritableJournalEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/journal-entries/',
    describeRoute({
      description: '',
      operationId: 'extras_journal-entries_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/journal-entries/',
    describeRoute({
      description: '',
      operationId: 'extras_journal-entries_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JournalEntrySchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', WritableJournalEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/journal-entries/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_journal-entries_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JournalEntrySchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    '/extras/journal-entries/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_journal-entries_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JournalEntrySchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', WritableJournalEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/journal-entries/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_journal-entries_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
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
    '/extras/journal-entries/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_journal-entries_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JournalEntrySchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', WritableJournalEntrySchema),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ObjectChangeSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          user: v.string(),
          user_name: v.string(),
          request_id: v.string(),
          action: v.string(),
          changed_object_type_id: v.string(),
          changed_object_id: v.string(),
          object_repr: v.string(),
          q: v.string(),
          time: v.string(),
          changed_object_type: v.string(),
          user_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          user__n: v.string(),
          user_name__n: v.string(),
          user_name__ic: v.string(),
          user_name__nic: v.string(),
          user_name__iew: v.string(),
          user_name__niew: v.string(),
          user_name__isw: v.string(),
          user_name__nisw: v.string(),
          user_name__ie: v.string(),
          user_name__nie: v.string(),
          user_name__empty: v.string(),
          action__n: v.string(),
          changed_object_type_id__n: v.string(),
          changed_object_id__n: v.string(),
          changed_object_id__lte: v.string(),
          changed_object_id__lt: v.string(),
          changed_object_id__gte: v.string(),
          changed_object_id__gt: v.string(),
          object_repr__n: v.string(),
          object_repr__ic: v.string(),
          object_repr__nic: v.string(),
          object_repr__iew: v.string(),
          object_repr__niew: v.string(),
          object_repr__isw: v.string(),
          object_repr__nisw: v.string(),
          object_repr__ie: v.string(),
          object_repr__nie: v.string(),
          object_repr__empty: v.string(),
          changed_object_type__n: v.string(),
          user_id__n: v.string(),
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
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extras/reports/:id/run/',
    describeRoute({
      description:
        'Run a Report identified as "<module>.<script>" and return the pending JobResult as the result',
      operationId: 'extras_reports_run',
      responses: { '201': { description: '' } },
      tags: ['extras'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/saved-filters/',
    describeRoute({
      description: '',
      operationId: 'extras_saved-filters_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(SavedFilterSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          content_types: v.string(),
          name: v.string(),
          slug: v.string(),
          description: v.string(),
          enabled: v.string(),
          shared: v.string(),
          weight: v.string(),
          q: v.string(),
          content_type_id: v.string(),
          user_id: v.string(),
          user: v.string(),
          usable: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          content_types__n: v.string(),
          content_types__ic: v.string(),
          content_types__nic: v.string(),
          content_types__iew: v.string(),
          content_types__niew: v.string(),
          content_types__isw: v.string(),
          content_types__nisw: v.string(),
          content_types__ie: v.string(),
          content_types__nie: v.string(),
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
          weight__n: v.string(),
          weight__lte: v.string(),
          weight__lt: v.string(),
          weight__gte: v.string(),
          weight__gt: v.string(),
          content_type_id__n: v.string(),
          content_type_id__lte: v.string(),
          content_type_id__lt: v.string(),
          content_type_id__gte: v.string(),
          content_type_id__gt: v.string(),
          user_id__n: v.string(),
          user__n: v.string(),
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
    '/extras/saved-filters/',
    describeRoute({
      description: '',
      operationId: 'extras_saved-filters_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SavedFilterSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', SavedFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extras/saved-filters/',
    describeRoute({
      description: '',
      operationId: 'extras_saved-filters_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SavedFilterSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', SavedFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/saved-filters/',
    describeRoute({
      description: '',
      operationId: 'extras_saved-filters_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/saved-filters/',
    describeRoute({
      description: '',
      operationId: 'extras_saved-filters_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SavedFilterSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', SavedFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/saved-filters/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_saved-filters_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SavedFilterSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    '/extras/saved-filters/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_saved-filters_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SavedFilterSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', SavedFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/saved-filters/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_saved-filters_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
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
    '/extras/saved-filters/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_saved-filters_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SavedFilterSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', SavedFilterSchema),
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
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/tags/',
    describeRoute({
      description: '',
      operationId: 'extras_tags_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(TagSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          color: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          content_type: v.string(),
          content_type_id: v.string(),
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
          color__n: v.string(),
          color__ic: v.string(),
          color__nic: v.string(),
          color__iew: v.string(),
          color__niew: v.string(),
          color__isw: v.string(),
          color__nisw: v.string(),
          color__ie: v.string(),
          color__nie: v.string(),
          color__empty: v.string(),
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
    '/extras/tags/',
    describeRoute({
      description: '',
      operationId: 'extras_tags_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', TagSchema),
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
  .delete(
    '/extras/tags/',
    describeRoute({
      description: '',
      operationId: 'extras_tags_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/tags/',
    describeRoute({
      description: '',
      operationId: 'extras_tags_bulk_partial_update',
      responses: {
        '200': {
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
      description: '',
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
    validator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/webhooks/',
    describeRoute({
      description: '',
      operationId: 'extras_webhooks_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(WebhookSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          type_create: v.string(),
          type_update: v.string(),
          type_delete: v.string(),
          payload_url: v.string(),
          enabled: v.string(),
          http_method: v.string(),
          http_content_type: v.string(),
          secret: v.string(),
          ssl_verification: v.string(),
          ca_file_path: v.string(),
          q: v.string(),
          content_type_id: v.string(),
          content_types: v.string(),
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
          payload_url__n: v.string(),
          payload_url__ic: v.string(),
          payload_url__nic: v.string(),
          payload_url__iew: v.string(),
          payload_url__niew: v.string(),
          payload_url__isw: v.string(),
          payload_url__nisw: v.string(),
          payload_url__ie: v.string(),
          payload_url__nie: v.string(),
          payload_url__empty: v.string(),
          http_method__n: v.string(),
          http_content_type__n: v.string(),
          http_content_type__ic: v.string(),
          http_content_type__nic: v.string(),
          http_content_type__iew: v.string(),
          http_content_type__niew: v.string(),
          http_content_type__isw: v.string(),
          http_content_type__nisw: v.string(),
          http_content_type__ie: v.string(),
          http_content_type__nie: v.string(),
          http_content_type__empty: v.string(),
          secret__n: v.string(),
          secret__ic: v.string(),
          secret__nic: v.string(),
          secret__iew: v.string(),
          secret__niew: v.string(),
          secret__isw: v.string(),
          secret__nisw: v.string(),
          secret__ie: v.string(),
          secret__nie: v.string(),
          secret__empty: v.string(),
          ca_file_path__n: v.string(),
          ca_file_path__ic: v.string(),
          ca_file_path__nic: v.string(),
          ca_file_path__iew: v.string(),
          ca_file_path__niew: v.string(),
          ca_file_path__isw: v.string(),
          ca_file_path__nisw: v.string(),
          ca_file_path__ie: v.string(),
          ca_file_path__nie: v.string(),
          ca_file_path__empty: v.string(),
          content_type_id__n: v.string(),
          content_type_id__lte: v.string(),
          content_type_id__lt: v.string(),
          content_type_id__gte: v.string(),
          content_type_id__gt: v.string(),
          content_types__n: v.string(),
          content_types__ic: v.string(),
          content_types__nic: v.string(),
          content_types__iew: v.string(),
          content_types__niew: v.string(),
          content_types__isw: v.string(),
          content_types__nisw: v.string(),
          content_types__ie: v.string(),
          content_types__nie: v.string(),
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
    '/extras/webhooks/',
    describeRoute({
      description: '',
      operationId: 'extras_webhooks_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extras/webhooks/',
    describeRoute({
      description: '',
      operationId: 'extras_webhooks_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/webhooks/',
    describeRoute({
      description: '',
      operationId: 'extras_webhooks_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/webhooks/',
    describeRoute({
      description: '',
      operationId: 'extras_webhooks_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/webhooks/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_webhooks_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    '/extras/webhooks/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_webhooks_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/webhooks/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_webhooks_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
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
    '/extras/webhooks/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_webhooks_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
