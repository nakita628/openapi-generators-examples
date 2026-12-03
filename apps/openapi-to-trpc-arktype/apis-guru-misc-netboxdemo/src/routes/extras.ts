import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const extrasRouter = t.router({
  getExtrasCustomFieldChoices: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExtrasCustomFieldChoicesId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExtrasConfigContexts: t.procedure
    .input(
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
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ConfigContextSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasConfigContexts: t.procedure
    .input(WritableConfigContextSchema)
    .output(ConfigContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasConfigContextsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ConfigContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasConfigContextsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'cluster_groups?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'clusters?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        data: 'string',
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'is_active?': 'boolean',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'platforms?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'regions?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'roles?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'sites?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'tags?': type(type('string').and(/^[-a-zA-Z0-9_]+$/))
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'tenant_groups?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'tenants?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'weight?': 'number.integer >= 0 & number.integer <= 32767',
      }),
    )
    .output(ConfigContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasConfigContextsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasConfigContextsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'cluster_groups?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'clusters?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        data: 'string',
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'is_active?': 'boolean',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'platforms?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'regions?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'roles?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'sites?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'tags?': type(type('string').and(/^[-a-zA-Z0-9_]+$/))
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'tenant_groups?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'tenants?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'weight?': 'number.integer >= 0 & number.integer <= 32767',
      }),
    )
    .output(ConfigContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasExportTemplates: t.procedure
    .input(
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
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ExportTemplateSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasExportTemplates: t.procedure
    .input(WritableExportTemplateSchema)
    .output(ExportTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasExportTemplatesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ExportTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasExportTemplatesId: t.procedure
    .input(
      type({
        id: 'number.integer',
        content_type: 'string',
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'file_extension?': type('string')
          .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
          .describe('Extension to append to the rendered filename'),
        'mime_type?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Defaults to <code>text/plain</code>'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        template_code: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
          ),
        'template_language?': "'django' | 'jinja2'",
      }),
    )
    .output(ExportTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasExportTemplatesId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasExportTemplatesId: t.procedure
    .input(
      type({
        id: 'number.integer',
        content_type: 'string',
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'file_extension?': type('string')
          .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
          .describe('Extension to append to the rendered filename'),
        'mime_type?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Defaults to <code>text/plain</code>'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        template_code: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
          ),
        'template_language?': "'django' | 'jinja2'",
      }),
    )
    .output(ExportTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasGraphs: t.procedure
    .input(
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
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(GraphSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasGraphs: t.procedure
    .input(GraphSchema)
    .output(GraphSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasGraphsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(GraphSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasGraphsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'link?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        source: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
        'template_language?': "'django' | 'jinja2'",
        type: 'string',
        'weight?': 'number.integer >= 0 & number.integer <= 32767',
      }),
    )
    .output(GraphSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasGraphsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasGraphsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'link?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        source: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
        'template_language?': "'django' | 'jinja2'",
        type: 'string',
        'weight?': 'number.integer >= 0 & number.integer <= 32767',
      }),
    )
    .output(GraphSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasImageAttachments: t.procedure
    .input(type({ 'limit?': 'number.integer', 'offset?': 'number.integer' }))
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ImageAttachmentSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasImageAttachments: t.procedure
    .input(ImageAttachmentSchema)
    .output(ImageAttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasImageAttachmentsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ImageAttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasImageAttachmentsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        content_type: 'string',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'image?': 'string.url',
        image_height: 'number.integer >= 0 & number.integer <= 32767',
        image_width: 'number.integer >= 0 & number.integer <= 32767',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        object_id: 'number.integer >= 0 & number.integer <= 2147483647',
        'parent?': type({ '[string]': 'string' }),
      }),
    )
    .output(ImageAttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasImageAttachmentsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasImageAttachmentsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        content_type: 'string',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'image?': 'string.url',
        image_height: 'number.integer >= 0 & number.integer <= 32767',
        image_width: 'number.integer >= 0 & number.integer <= 32767',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        object_id: 'number.integer >= 0 & number.integer <= 2147483647',
        'parent?': type({ '[string]': 'string' }),
      }),
    )
    .output(ImageAttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasObjectChanges: t.procedure
    .input(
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
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ObjectChangeSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasObjectChangesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ObjectChangeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasReports: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExtrasReportsId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postExtrasReportsIdRun: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExtrasScripts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExtrasScriptsId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExtrasTags: t.procedure
    .input(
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
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(TagSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasTags: t.procedure
    .input(TagSchema)
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasTagsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasTagsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'color?': type('string')
          .and(/^[0-9a-f]{6}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tagged_items?': 'number.integer',
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasTagsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasTagsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'color?': type('string')
          .and(/^[0-9a-f]{6}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tagged_items?': 'number.integer',
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
