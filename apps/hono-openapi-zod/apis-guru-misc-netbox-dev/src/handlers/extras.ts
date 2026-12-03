import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(ConfigContextSchema),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        is_active: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        device_type_id: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        platform_id: z.string().exactOptional(),
        platform: z.string().exactOptional(),
        cluster_type_id: z.string().exactOptional(),
        cluster_type: z.string().exactOptional(),
        cluster_group_id: z.string().exactOptional(),
        cluster_group: z.string().exactOptional(),
        cluster_id: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        tag_id: z.string().exactOptional(),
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
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        device_type_id__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        platform_id__n: z.string().exactOptional(),
        platform__n: z.string().exactOptional(),
        cluster_type_id__n: z.string().exactOptional(),
        cluster_type__n: z.string().exactOptional(),
        cluster_group_id__n: z.string().exactOptional(),
        cluster_group__n: z.string().exactOptional(),
        cluster_id__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        tag_id__n: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(ContentTypeSchema),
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        app_label: z.string().exactOptional(),
        model: z.string().exactOptional(),
        q: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(CustomFieldSchema),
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
      z.object({
        id: z.string().exactOptional(),
        content_types: z.string().exactOptional(),
        name: z.string().exactOptional(),
        group_name: z.string().exactOptional(),
        required: z.string().exactOptional(),
        search_weight: z.string().exactOptional(),
        filter_logic: z.string().exactOptional(),
        ui_visibility: z.string().exactOptional(),
        weight: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        type: z.string().exactOptional(),
        content_type_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        content_types__n: z.string().exactOptional(),
        content_types__ic: z.string().exactOptional(),
        content_types__nic: z.string().exactOptional(),
        content_types__iew: z.string().exactOptional(),
        content_types__niew: z.string().exactOptional(),
        content_types__isw: z.string().exactOptional(),
        content_types__nisw: z.string().exactOptional(),
        content_types__ie: z.string().exactOptional(),
        content_types__nie: z.string().exactOptional(),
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
        group_name__n: z.string().exactOptional(),
        group_name__ic: z.string().exactOptional(),
        group_name__nic: z.string().exactOptional(),
        group_name__iew: z.string().exactOptional(),
        group_name__niew: z.string().exactOptional(),
        group_name__isw: z.string().exactOptional(),
        group_name__nisw: z.string().exactOptional(),
        group_name__ie: z.string().exactOptional(),
        group_name__nie: z.string().exactOptional(),
        group_name__empty: z.string().exactOptional(),
        search_weight__n: z.string().exactOptional(),
        search_weight__lte: z.string().exactOptional(),
        search_weight__lt: z.string().exactOptional(),
        search_weight__gte: z.string().exactOptional(),
        search_weight__gt: z.string().exactOptional(),
        filter_logic__n: z.string().exactOptional(),
        ui_visibility__n: z.string().exactOptional(),
        weight__n: z.string().exactOptional(),
        weight__lte: z.string().exactOptional(),
        weight__lt: z.string().exactOptional(),
        weight__gte: z.string().exactOptional(),
        weight__gt: z.string().exactOptional(),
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
        type__n: z.string().exactOptional(),
        content_type_id__n: z.string().exactOptional(),
        content_type_id__lte: z.string().exactOptional(),
        content_type_id__lt: z.string().exactOptional(),
        content_type_id__gte: z.string().exactOptional(),
        content_type_id__gt: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(CustomLinkSchema),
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
      z.object({
        id: z.string().exactOptional(),
        content_types: z.string().exactOptional(),
        name: z.string().exactOptional(),
        enabled: z.string().exactOptional(),
        link_text: z.string().exactOptional(),
        link_url: z.string().exactOptional(),
        weight: z.string().exactOptional(),
        group_name: z.string().exactOptional(),
        new_window: z.string().exactOptional(),
        q: z.string().exactOptional(),
        content_type_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        content_types__n: z.string().exactOptional(),
        content_types__ic: z.string().exactOptional(),
        content_types__nic: z.string().exactOptional(),
        content_types__iew: z.string().exactOptional(),
        content_types__niew: z.string().exactOptional(),
        content_types__isw: z.string().exactOptional(),
        content_types__nisw: z.string().exactOptional(),
        content_types__ie: z.string().exactOptional(),
        content_types__nie: z.string().exactOptional(),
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
        link_text__n: z.string().exactOptional(),
        link_text__ic: z.string().exactOptional(),
        link_text__nic: z.string().exactOptional(),
        link_text__iew: z.string().exactOptional(),
        link_text__niew: z.string().exactOptional(),
        link_text__isw: z.string().exactOptional(),
        link_text__nisw: z.string().exactOptional(),
        link_text__ie: z.string().exactOptional(),
        link_text__nie: z.string().exactOptional(),
        link_url__n: z.string().exactOptional(),
        link_url__ic: z.string().exactOptional(),
        link_url__nic: z.string().exactOptional(),
        link_url__iew: z.string().exactOptional(),
        link_url__niew: z.string().exactOptional(),
        link_url__isw: z.string().exactOptional(),
        link_url__nisw: z.string().exactOptional(),
        link_url__ie: z.string().exactOptional(),
        link_url__nie: z.string().exactOptional(),
        weight__n: z.string().exactOptional(),
        weight__lte: z.string().exactOptional(),
        weight__lt: z.string().exactOptional(),
        weight__gte: z.string().exactOptional(),
        weight__gt: z.string().exactOptional(),
        group_name__n: z.string().exactOptional(),
        group_name__ic: z.string().exactOptional(),
        group_name__nic: z.string().exactOptional(),
        group_name__iew: z.string().exactOptional(),
        group_name__niew: z.string().exactOptional(),
        group_name__isw: z.string().exactOptional(),
        group_name__nisw: z.string().exactOptional(),
        group_name__ie: z.string().exactOptional(),
        group_name__nie: z.string().exactOptional(),
        group_name__empty: z.string().exactOptional(),
        content_type_id__n: z.string().exactOptional(),
        content_type_id__lte: z.string().exactOptional(),
        content_type_id__lt: z.string().exactOptional(),
        content_type_id__gte: z.string().exactOptional(),
        content_type_id__gt: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(ExportTemplateSchema),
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
      z.object({
        id: z.string().exactOptional(),
        content_types: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        content_type_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        content_types__n: z.string().exactOptional(),
        content_types__ic: z.string().exactOptional(),
        content_types__nic: z.string().exactOptional(),
        content_types__iew: z.string().exactOptional(),
        content_types__niew: z.string().exactOptional(),
        content_types__isw: z.string().exactOptional(),
        content_types__nisw: z.string().exactOptional(),
        content_types__ie: z.string().exactOptional(),
        content_types__nie: z.string().exactOptional(),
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
        content_type_id__n: z.string().exactOptional(),
        content_type_id__lte: z.string().exactOptional(),
        content_type_id__lt: z.string().exactOptional(),
        content_type_id__gte: z.string().exactOptional(),
        content_type_id__gt: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(ImageAttachmentSchema),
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
      z.object({
        id: z.string().exactOptional(),
        content_type_id: z.string().exactOptional(),
        object_id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        q: z.string().exactOptional(),
        created: z.string().exactOptional(),
        content_type: z.string().exactOptional(),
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
        content_type__n: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(JobResultSchema),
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
      z.object({
        id: z.string().exactOptional(),
        interval: z.string().exactOptional(),
        status: z.string().exactOptional(),
        user: z.string().exactOptional(),
        obj_type: z.string().exactOptional(),
        name: z.string().exactOptional(),
        q: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__before: z.string().exactOptional(),
        created__after: z.string().exactOptional(),
        scheduled: z.string().exactOptional(),
        scheduled__before: z.string().exactOptional(),
        scheduled__after: z.string().exactOptional(),
        started: z.string().exactOptional(),
        started__before: z.string().exactOptional(),
        started__after: z.string().exactOptional(),
        completed: z.string().exactOptional(),
        completed__before: z.string().exactOptional(),
        completed__after: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        interval__n: z.string().exactOptional(),
        interval__lte: z.string().exactOptional(),
        interval__lt: z.string().exactOptional(),
        interval__gte: z.string().exactOptional(),
        interval__gt: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        user__n: z.string().exactOptional(),
        obj_type__n: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(JournalEntrySchema),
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
      z.object({
        id: z.string().exactOptional(),
        assigned_object_type_id: z.string().exactOptional(),
        assigned_object_id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        kind: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        assigned_object_type: z.string().exactOptional(),
        created_by_id: z.string().exactOptional(),
        created_by: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        assigned_object_type_id__n: z.string().exactOptional(),
        assigned_object_id__n: z.string().exactOptional(),
        assigned_object_id__lte: z.string().exactOptional(),
        assigned_object_id__lt: z.string().exactOptional(),
        assigned_object_id__gte: z.string().exactOptional(),
        assigned_object_id__gt: z.string().exactOptional(),
        kind__n: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        assigned_object_type__n: z.string().exactOptional(),
        created_by_id__n: z.string().exactOptional(),
        created_by__n: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(ObjectChangeSchema),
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
      z.object({
        id: z.string().exactOptional(),
        user: z.string().exactOptional(),
        user_name: z.string().exactOptional(),
        request_id: z.string().exactOptional(),
        action: z.string().exactOptional(),
        changed_object_type_id: z.string().exactOptional(),
        changed_object_id: z.string().exactOptional(),
        object_repr: z.string().exactOptional(),
        q: z.string().exactOptional(),
        time: z.string().exactOptional(),
        changed_object_type: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        user__n: z.string().exactOptional(),
        user_name__n: z.string().exactOptional(),
        user_name__ic: z.string().exactOptional(),
        user_name__nic: z.string().exactOptional(),
        user_name__iew: z.string().exactOptional(),
        user_name__niew: z.string().exactOptional(),
        user_name__isw: z.string().exactOptional(),
        user_name__nisw: z.string().exactOptional(),
        user_name__ie: z.string().exactOptional(),
        user_name__nie: z.string().exactOptional(),
        user_name__empty: z.string().exactOptional(),
        action__n: z.string().exactOptional(),
        changed_object_type_id__n: z.string().exactOptional(),
        changed_object_id__n: z.string().exactOptional(),
        changed_object_id__lte: z.string().exactOptional(),
        changed_object_id__lt: z.string().exactOptional(),
        changed_object_id__gte: z.string().exactOptional(),
        changed_object_id__gt: z.string().exactOptional(),
        object_repr__n: z.string().exactOptional(),
        object_repr__ic: z.string().exactOptional(),
        object_repr__nic: z.string().exactOptional(),
        object_repr__iew: z.string().exactOptional(),
        object_repr__niew: z.string().exactOptional(),
        object_repr__isw: z.string().exactOptional(),
        object_repr__nisw: z.string().exactOptional(),
        object_repr__ie: z.string().exactOptional(),
        object_repr__nie: z.string().exactOptional(),
        object_repr__empty: z.string().exactOptional(),
        changed_object_type__n: z.string().exactOptional(),
        user_id__n: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(SavedFilterSchema),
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
      z.object({
        id: z.string().exactOptional(),
        content_types: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        enabled: z.string().exactOptional(),
        shared: z.string().exactOptional(),
        weight: z.string().exactOptional(),
        q: z.string().exactOptional(),
        content_type_id: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        user: z.string().exactOptional(),
        usable: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        content_types__n: z.string().exactOptional(),
        content_types__ic: z.string().exactOptional(),
        content_types__nic: z.string().exactOptional(),
        content_types__iew: z.string().exactOptional(),
        content_types__niew: z.string().exactOptional(),
        content_types__isw: z.string().exactOptional(),
        content_types__nisw: z.string().exactOptional(),
        content_types__ie: z.string().exactOptional(),
        content_types__nie: z.string().exactOptional(),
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
        weight__n: z.string().exactOptional(),
        weight__lte: z.string().exactOptional(),
        weight__lt: z.string().exactOptional(),
        weight__gte: z.string().exactOptional(),
        weight__gt: z.string().exactOptional(),
        content_type_id__n: z.string().exactOptional(),
        content_type_id__lte: z.string().exactOptional(),
        content_type_id__lt: z.string().exactOptional(),
        content_type_id__gte: z.string().exactOptional(),
        content_type_id__gt: z.string().exactOptional(),
        user_id__n: z.string().exactOptional(),
        user__n: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
    validator('param', z.object({ id: z.string() })),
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
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(TagSchema),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        color: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        content_type: z.string().exactOptional(),
        content_type_id: z.string().exactOptional(),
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
        color__n: z.string().exactOptional(),
        color__ic: z.string().exactOptional(),
        color__nic: z.string().exactOptional(),
        color__iew: z.string().exactOptional(),
        color__niew: z.string().exactOptional(),
        color__isw: z.string().exactOptional(),
        color__nisw: z.string().exactOptional(),
        color__ie: z.string().exactOptional(),
        color__nie: z.string().exactOptional(),
        color__empty: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(WebhookSchema),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type_create: z.string().exactOptional(),
        type_update: z.string().exactOptional(),
        type_delete: z.string().exactOptional(),
        payload_url: z.string().exactOptional(),
        enabled: z.string().exactOptional(),
        http_method: z.string().exactOptional(),
        http_content_type: z.string().exactOptional(),
        secret: z.string().exactOptional(),
        ssl_verification: z.string().exactOptional(),
        ca_file_path: z.string().exactOptional(),
        q: z.string().exactOptional(),
        content_type_id: z.string().exactOptional(),
        content_types: z.string().exactOptional(),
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
        payload_url__n: z.string().exactOptional(),
        payload_url__ic: z.string().exactOptional(),
        payload_url__nic: z.string().exactOptional(),
        payload_url__iew: z.string().exactOptional(),
        payload_url__niew: z.string().exactOptional(),
        payload_url__isw: z.string().exactOptional(),
        payload_url__nisw: z.string().exactOptional(),
        payload_url__ie: z.string().exactOptional(),
        payload_url__nie: z.string().exactOptional(),
        payload_url__empty: z.string().exactOptional(),
        http_method__n: z.string().exactOptional(),
        http_content_type__n: z.string().exactOptional(),
        http_content_type__ic: z.string().exactOptional(),
        http_content_type__nic: z.string().exactOptional(),
        http_content_type__iew: z.string().exactOptional(),
        http_content_type__niew: z.string().exactOptional(),
        http_content_type__isw: z.string().exactOptional(),
        http_content_type__nisw: z.string().exactOptional(),
        http_content_type__ie: z.string().exactOptional(),
        http_content_type__nie: z.string().exactOptional(),
        http_content_type__empty: z.string().exactOptional(),
        secret__n: z.string().exactOptional(),
        secret__ic: z.string().exactOptional(),
        secret__nic: z.string().exactOptional(),
        secret__iew: z.string().exactOptional(),
        secret__niew: z.string().exactOptional(),
        secret__isw: z.string().exactOptional(),
        secret__nisw: z.string().exactOptional(),
        secret__ie: z.string().exactOptional(),
        secret__nie: z.string().exactOptional(),
        secret__empty: z.string().exactOptional(),
        ca_file_path__n: z.string().exactOptional(),
        ca_file_path__ic: z.string().exactOptional(),
        ca_file_path__nic: z.string().exactOptional(),
        ca_file_path__iew: z.string().exactOptional(),
        ca_file_path__niew: z.string().exactOptional(),
        ca_file_path__isw: z.string().exactOptional(),
        ca_file_path__nisw: z.string().exactOptional(),
        ca_file_path__ie: z.string().exactOptional(),
        ca_file_path__nie: z.string().exactOptional(),
        ca_file_path__empty: z.string().exactOptional(),
        content_type_id__n: z.string().exactOptional(),
        content_type_id__lte: z.string().exactOptional(),
        content_type_id__lt: z.string().exactOptional(),
        content_type_id__gte: z.string().exactOptional(),
        content_type_id__gt: z.string().exactOptional(),
        content_types__n: z.string().exactOptional(),
        content_types__ic: z.string().exactOptional(),
        content_types__nic: z.string().exactOptional(),
        content_types__iew: z.string().exactOptional(),
        content_types__niew: z.string().exactOptional(),
        content_types__isw: z.string().exactOptional(),
        content_types__nisw: z.string().exactOptional(),
        content_types__ie: z.string().exactOptional(),
        content_types__nie: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
