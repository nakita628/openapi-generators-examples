import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CustomLinkSchema,
  ExportTemplateSchema,
  ImageAttachmentSchema,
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
    sValidator(
      'query',
      type({
        'id?': 'string',
        'name?': 'string',
        'is_active?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_group?': 'string',
        'site_group_id?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'location_id?': 'string',
        'location?': 'string',
        'device_type_id?': 'string',
        'role_id?': 'string',
        'role?': 'string',
        'platform_id?': 'string',
        'platform?': 'string',
        'cluster_type_id?': 'string',
        'cluster_type?': 'string',
        'cluster_group_id?': 'string',
        'cluster_group?': 'string',
        'cluster_id?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'tag_id?': 'string',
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
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_group__n?': 'string',
        'site_group_id__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'location_id__n?': 'string',
        'location__n?': 'string',
        'device_type_id__n?': 'string',
        'role_id__n?': 'string',
        'role__n?': 'string',
        'platform_id__n?': 'string',
        'platform__n?': 'string',
        'cluster_type_id__n?': 'string',
        'cluster_type__n?': 'string',
        'cluster_group_id__n?': 'string',
        'cluster_group__n?': 'string',
        'cluster_id__n?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'tag_id__n?': 'string',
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
  .put('/extras/config-contexts/', sValidator('json', WritableConfigContextSchema), (c) => { throw new Error('Not implemented') })
  .post('/extras/config-contexts/', sValidator('json', WritableConfigContextSchema), (c) => { throw new Error('Not implemented') })
  .delete('/extras/config-contexts/', (c) => { throw new Error('Not implemented') })
  .patch('/extras/config-contexts/', sValidator('json', WritableConfigContextSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/extras/config-contexts/:id/',
    sValidator(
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
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', WritableConfigContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/config-contexts/:id/',
    sValidator(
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
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', WritableConfigContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/content-types/',
    sValidator(
      'query',
      type({
        'id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'app_label?': 'string',
        'model?': 'string',
        'q?': 'string',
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
  .get(
    '/extras/content-types/:id/',
    sValidator(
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
    '/extras/custom-fields/',
    sValidator(
      'query',
      type({
        'id?': 'string',
        'content_types?': 'string',
        'name?': 'string',
        'group_name?': 'string',
        'required?': 'string',
        'search_weight?': 'string',
        'filter_logic?': 'string',
        'ui_visibility?': 'string',
        'weight?': 'string',
        'description?': 'string',
        'q?': 'string',
        'type?': 'string',
        'content_type_id?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'content_types__n?': 'string',
        'content_types__ic?': 'string',
        'content_types__nic?': 'string',
        'content_types__iew?': 'string',
        'content_types__niew?': 'string',
        'content_types__isw?': 'string',
        'content_types__nisw?': 'string',
        'content_types__ie?': 'string',
        'content_types__nie?': 'string',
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
        'group_name__n?': 'string',
        'group_name__ic?': 'string',
        'group_name__nic?': 'string',
        'group_name__iew?': 'string',
        'group_name__niew?': 'string',
        'group_name__isw?': 'string',
        'group_name__nisw?': 'string',
        'group_name__ie?': 'string',
        'group_name__nie?': 'string',
        'group_name__empty?': 'string',
        'search_weight__n?': 'string',
        'search_weight__lte?': 'string',
        'search_weight__lt?': 'string',
        'search_weight__gte?': 'string',
        'search_weight__gt?': 'string',
        'filter_logic__n?': 'string',
        'ui_visibility__n?': 'string',
        'weight__n?': 'string',
        'weight__lte?': 'string',
        'weight__lt?': 'string',
        'weight__gte?': 'string',
        'weight__gt?': 'string',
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
        'type__n?': 'string',
        'content_type_id__n?': 'string',
        'content_type_id__lte?': 'string',
        'content_type_id__lt?': 'string',
        'content_type_id__gte?': 'string',
        'content_type_id__gt?': 'string',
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
  .put('/extras/custom-fields/', sValidator('json', WritableCustomFieldSchema), (c) => { throw new Error('Not implemented') })
  .post('/extras/custom-fields/', sValidator('json', WritableCustomFieldSchema), (c) => { throw new Error('Not implemented') })
  .delete('/extras/custom-fields/', (c) => { throw new Error('Not implemented') })
  .patch('/extras/custom-fields/', sValidator('json', WritableCustomFieldSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/extras/custom-fields/:id/',
    sValidator(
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
    '/extras/custom-fields/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', WritableCustomFieldSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/custom-fields/:id/',
    sValidator(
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
    '/extras/custom-fields/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', WritableCustomFieldSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/custom-links/',
    sValidator(
      'query',
      type({
        'id?': 'string',
        'content_types?': 'string',
        'name?': 'string',
        'enabled?': 'string',
        'link_text?': 'string',
        'link_url?': 'string',
        'weight?': 'string',
        'group_name?': 'string',
        'new_window?': 'string',
        'q?': 'string',
        'content_type_id?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'content_types__n?': 'string',
        'content_types__ic?': 'string',
        'content_types__nic?': 'string',
        'content_types__iew?': 'string',
        'content_types__niew?': 'string',
        'content_types__isw?': 'string',
        'content_types__nisw?': 'string',
        'content_types__ie?': 'string',
        'content_types__nie?': 'string',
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
        'link_text__n?': 'string',
        'link_text__ic?': 'string',
        'link_text__nic?': 'string',
        'link_text__iew?': 'string',
        'link_text__niew?': 'string',
        'link_text__isw?': 'string',
        'link_text__nisw?': 'string',
        'link_text__ie?': 'string',
        'link_text__nie?': 'string',
        'link_url__n?': 'string',
        'link_url__ic?': 'string',
        'link_url__nic?': 'string',
        'link_url__iew?': 'string',
        'link_url__niew?': 'string',
        'link_url__isw?': 'string',
        'link_url__nisw?': 'string',
        'link_url__ie?': 'string',
        'link_url__nie?': 'string',
        'weight__n?': 'string',
        'weight__lte?': 'string',
        'weight__lt?': 'string',
        'weight__gte?': 'string',
        'weight__gt?': 'string',
        'group_name__n?': 'string',
        'group_name__ic?': 'string',
        'group_name__nic?': 'string',
        'group_name__iew?': 'string',
        'group_name__niew?': 'string',
        'group_name__isw?': 'string',
        'group_name__nisw?': 'string',
        'group_name__ie?': 'string',
        'group_name__nie?': 'string',
        'group_name__empty?': 'string',
        'content_type_id__n?': 'string',
        'content_type_id__lte?': 'string',
        'content_type_id__lt?': 'string',
        'content_type_id__gte?': 'string',
        'content_type_id__gt?': 'string',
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
  .put('/extras/custom-links/', sValidator('json', CustomLinkSchema), (c) => { throw new Error('Not implemented') })
  .post('/extras/custom-links/', sValidator('json', CustomLinkSchema), (c) => { throw new Error('Not implemented') })
  .delete('/extras/custom-links/', (c) => { throw new Error('Not implemented') })
  .patch('/extras/custom-links/', sValidator('json', CustomLinkSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/extras/custom-links/:id/',
    sValidator(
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
    '/extras/custom-links/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', CustomLinkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/custom-links/:id/',
    sValidator(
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
    '/extras/custom-links/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', CustomLinkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/export-templates/',
    sValidator(
      'query',
      type({
        'id?': 'string',
        'content_types?': 'string',
        'name?': 'string',
        'description?': 'string',
        'q?': 'string',
        'content_type_id?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'content_types__n?': 'string',
        'content_types__ic?': 'string',
        'content_types__nic?': 'string',
        'content_types__iew?': 'string',
        'content_types__niew?': 'string',
        'content_types__isw?': 'string',
        'content_types__nisw?': 'string',
        'content_types__ie?': 'string',
        'content_types__nie?': 'string',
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
        'content_type_id__n?': 'string',
        'content_type_id__lte?': 'string',
        'content_type_id__lt?': 'string',
        'content_type_id__gte?': 'string',
        'content_type_id__gt?': 'string',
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
  .put('/extras/export-templates/', sValidator('json', ExportTemplateSchema), (c) => { throw new Error('Not implemented') })
  .post('/extras/export-templates/', sValidator('json', ExportTemplateSchema), (c) => { throw new Error('Not implemented') })
  .delete('/extras/export-templates/', (c) => { throw new Error('Not implemented') })
  .patch('/extras/export-templates/', sValidator('json', ExportTemplateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/extras/export-templates/:id/',
    sValidator(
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
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', ExportTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/export-templates/:id/',
    sValidator(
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
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', ExportTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/image-attachments/',
    sValidator(
      'query',
      type({
        'id?': 'string',
        'content_type_id?': 'string',
        'object_id?': 'string',
        'name?': 'string',
        'q?': 'string',
        'created?': 'string',
        'content_type?': 'string',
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
        'content_type__n?': 'string',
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
  .put('/extras/image-attachments/', sValidator('json', ImageAttachmentSchema), (c) => { throw new Error('Not implemented') })
  .post('/extras/image-attachments/', sValidator('json', ImageAttachmentSchema), (c) => { throw new Error('Not implemented') })
  .delete('/extras/image-attachments/', (c) => { throw new Error('Not implemented') })
  .patch('/extras/image-attachments/', sValidator('json', ImageAttachmentSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/extras/image-attachments/:id/',
    sValidator(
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
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', ImageAttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/image-attachments/:id/',
    sValidator(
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
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', ImageAttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/job-results/',
    sValidator(
      'query',
      type({
        'id?': 'string',
        'interval?': 'string',
        'status?': 'string',
        'user?': 'string',
        'obj_type?': 'string',
        'name?': 'string',
        'q?': 'string',
        'created?': 'string',
        'created__before?': 'string',
        'created__after?': 'string',
        'scheduled?': 'string',
        'scheduled__before?': 'string',
        'scheduled__after?': 'string',
        'started?': 'string',
        'started__before?': 'string',
        'started__after?': 'string',
        'completed?': 'string',
        'completed__before?': 'string',
        'completed__after?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'interval__n?': 'string',
        'interval__lte?': 'string',
        'interval__lt?': 'string',
        'interval__gte?': 'string',
        'interval__gt?': 'string',
        'status__n?': 'string',
        'user__n?': 'string',
        'obj_type__n?': 'string',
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
  .get(
    '/extras/job-results/:id/',
    sValidator(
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
    '/extras/journal-entries/',
    sValidator(
      'query',
      type({
        'id?': 'string',
        'assigned_object_type_id?': 'string',
        'assigned_object_id?': 'string',
        'created?': 'string',
        'kind?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'assigned_object_type?': 'string',
        'created_by_id?': 'string',
        'created_by?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'assigned_object_type_id__n?': 'string',
        'assigned_object_id__n?': 'string',
        'assigned_object_id__lte?': 'string',
        'assigned_object_id__lt?': 'string',
        'assigned_object_id__gte?': 'string',
        'assigned_object_id__gt?': 'string',
        'kind__n?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'assigned_object_type__n?': 'string',
        'created_by_id__n?': 'string',
        'created_by__n?': 'string',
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
  .put('/extras/journal-entries/', sValidator('json', WritableJournalEntrySchema), (c) => { throw new Error('Not implemented') })
  .post('/extras/journal-entries/', sValidator('json', WritableJournalEntrySchema), (c) => { throw new Error('Not implemented') })
  .delete('/extras/journal-entries/', (c) => { throw new Error('Not implemented') })
  .patch('/extras/journal-entries/', sValidator('json', WritableJournalEntrySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/extras/journal-entries/:id/',
    sValidator(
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
    '/extras/journal-entries/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', WritableJournalEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/journal-entries/:id/',
    sValidator(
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
    '/extras/journal-entries/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', WritableJournalEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/object-changes/',
    sValidator(
      'query',
      type({
        'id?': 'string',
        'user?': 'string',
        'user_name?': 'string',
        'request_id?': 'string',
        'action?': 'string',
        'changed_object_type_id?': 'string',
        'changed_object_id?': 'string',
        'object_repr?': 'string',
        'q?': 'string',
        'time?': 'string',
        'changed_object_type?': 'string',
        'user_id?': 'string',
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
        'user_name__empty?': 'string',
        'action__n?': 'string',
        'changed_object_type_id__n?': 'string',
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
        'object_repr__empty?': 'string',
        'changed_object_type__n?': 'string',
        'user_id__n?': 'string',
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
  .get(
    '/extras/object-changes/:id/',
    sValidator(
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
  .get('/extras/reports/', (c) => { throw new Error('Not implemented') })
  .get('/extras/reports/:id/', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/extras/reports/:id/run/', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/extras/saved-filters/',
    sValidator(
      'query',
      type({
        'id?': 'string',
        'content_types?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'description?': 'string',
        'enabled?': 'string',
        'shared?': 'string',
        'weight?': 'string',
        'q?': 'string',
        'content_type_id?': 'string',
        'user_id?': 'string',
        'user?': 'string',
        'usable?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'content_types__n?': 'string',
        'content_types__ic?': 'string',
        'content_types__nic?': 'string',
        'content_types__iew?': 'string',
        'content_types__niew?': 'string',
        'content_types__isw?': 'string',
        'content_types__nisw?': 'string',
        'content_types__ie?': 'string',
        'content_types__nie?': 'string',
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
        'weight__n?': 'string',
        'weight__lte?': 'string',
        'weight__lt?': 'string',
        'weight__gte?': 'string',
        'weight__gt?': 'string',
        'content_type_id__n?': 'string',
        'content_type_id__lte?': 'string',
        'content_type_id__lt?': 'string',
        'content_type_id__gte?': 'string',
        'content_type_id__gt?': 'string',
        'user_id__n?': 'string',
        'user__n?': 'string',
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
  .put('/extras/saved-filters/', sValidator('json', SavedFilterSchema), (c) => { throw new Error('Not implemented') })
  .post('/extras/saved-filters/', sValidator('json', SavedFilterSchema), (c) => { throw new Error('Not implemented') })
  .delete('/extras/saved-filters/', (c) => { throw new Error('Not implemented') })
  .patch('/extras/saved-filters/', sValidator('json', SavedFilterSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/extras/saved-filters/:id/',
    sValidator(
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
    '/extras/saved-filters/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', SavedFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/saved-filters/:id/',
    sValidator(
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
    '/extras/saved-filters/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', SavedFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/extras/scripts/', (c) => { throw new Error('Not implemented') })
  .get('/extras/scripts/:id/', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/extras/tags/',
    sValidator(
      'query',
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'color?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'content_type?': 'string',
        'content_type_id?': 'string',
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
        'color__n?': 'string',
        'color__ic?': 'string',
        'color__nic?': 'string',
        'color__iew?': 'string',
        'color__niew?': 'string',
        'color__isw?': 'string',
        'color__nisw?': 'string',
        'color__ie?': 'string',
        'color__nie?': 'string',
        'color__empty?': 'string',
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
  .put('/extras/tags/', sValidator('json', TagSchema), (c) => { throw new Error('Not implemented') })
  .post('/extras/tags/', sValidator('json', TagSchema), (c) => { throw new Error('Not implemented') })
  .delete('/extras/tags/', (c) => { throw new Error('Not implemented') })
  .patch('/extras/tags/', sValidator('json', TagSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/extras/tags/:id/',
    sValidator(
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
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/tags/:id/',
    sValidator(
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
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/webhooks/',
    sValidator(
      'query',
      type({
        'id?': 'string',
        'name?': 'string',
        'type_create?': 'string',
        'type_update?': 'string',
        'type_delete?': 'string',
        'payload_url?': 'string',
        'enabled?': 'string',
        'http_method?': 'string',
        'http_content_type?': 'string',
        'secret?': 'string',
        'ssl_verification?': 'string',
        'ca_file_path?': 'string',
        'q?': 'string',
        'content_type_id?': 'string',
        'content_types?': 'string',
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
        'payload_url__n?': 'string',
        'payload_url__ic?': 'string',
        'payload_url__nic?': 'string',
        'payload_url__iew?': 'string',
        'payload_url__niew?': 'string',
        'payload_url__isw?': 'string',
        'payload_url__nisw?': 'string',
        'payload_url__ie?': 'string',
        'payload_url__nie?': 'string',
        'payload_url__empty?': 'string',
        'http_method__n?': 'string',
        'http_content_type__n?': 'string',
        'http_content_type__ic?': 'string',
        'http_content_type__nic?': 'string',
        'http_content_type__iew?': 'string',
        'http_content_type__niew?': 'string',
        'http_content_type__isw?': 'string',
        'http_content_type__nisw?': 'string',
        'http_content_type__ie?': 'string',
        'http_content_type__nie?': 'string',
        'http_content_type__empty?': 'string',
        'secret__n?': 'string',
        'secret__ic?': 'string',
        'secret__nic?': 'string',
        'secret__iew?': 'string',
        'secret__niew?': 'string',
        'secret__isw?': 'string',
        'secret__nisw?': 'string',
        'secret__ie?': 'string',
        'secret__nie?': 'string',
        'secret__empty?': 'string',
        'ca_file_path__n?': 'string',
        'ca_file_path__ic?': 'string',
        'ca_file_path__nic?': 'string',
        'ca_file_path__iew?': 'string',
        'ca_file_path__niew?': 'string',
        'ca_file_path__isw?': 'string',
        'ca_file_path__nisw?': 'string',
        'ca_file_path__ie?': 'string',
        'ca_file_path__nie?': 'string',
        'ca_file_path__empty?': 'string',
        'content_type_id__n?': 'string',
        'content_type_id__lte?': 'string',
        'content_type_id__lt?': 'string',
        'content_type_id__gte?': 'string',
        'content_type_id__gt?': 'string',
        'content_types__n?': 'string',
        'content_types__ic?': 'string',
        'content_types__nic?': 'string',
        'content_types__iew?': 'string',
        'content_types__niew?': 'string',
        'content_types__isw?': 'string',
        'content_types__nisw?': 'string',
        'content_types__ie?': 'string',
        'content_types__nie?': 'string',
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
  .put('/extras/webhooks/', sValidator('json', WebhookSchema), (c) => { throw new Error('Not implemented') })
  .post('/extras/webhooks/', sValidator('json', WebhookSchema), (c) => { throw new Error('Not implemented') })
  .delete('/extras/webhooks/', (c) => { throw new Error('Not implemented') })
  .patch('/extras/webhooks/', sValidator('json', WebhookSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/extras/webhooks/:id/',
    sValidator(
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
    '/extras/webhooks/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/webhooks/:id/',
    sValidator(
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
    '/extras/webhooks/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
