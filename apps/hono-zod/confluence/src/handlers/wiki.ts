import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AccountIdSchema,
  AuditRecordCreateSchema,
  AttachmentPropertiesUpdateBodySchema,
  ContentBlueprintDraftSchema,
  ContentBodyCreateSchema,
  ContentRestrictionAddOrUpdateArraySchema,
  ContentStateRestInputSchema,
  ContentTemplateCreateSchema,
  ContentTemplateUpdateSchema,
  BulkContentBodyConversionInputSchema,
  CopyPageHierarchyRequestSchema,
  CopyPageRequestSchema,
  GroupNameSchema,
  LabelCreateSchema,
  LabelCreateArraySchema,
  LookAndFeelSchema,
  LookAndFeelSelectionSchema,
  RetentionPeriodSchema,
  SpaceCreateSchema,
  SpaceUpdateSchema,
  SpaceSettingsUpdateSchema,
  ThemeUpdateSchema,
  UserPropertyCreateSchema,
  UserPropertyUpdateSchema,
  VersionRestoreSchema,
  SpacePermissionRequestSchema,
  SpacePermissionCustomContentSchema,
  ContentPermissionRequestSchema,
} from '../components'

export const wikiHandler = new Hono()
  .get(
    '/wiki/rest/api/audit',
    sValidator(
      'query',
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(1000)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/wiki/rest/api/audit', sValidator('json', AuditRecordCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/wiki/rest/api/audit/export',
    sValidator(
      'query',
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        format: z.enum(['csv', 'zip']).default('csv').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/wiki/rest/api/audit/retention', (c) => { throw new Error('Not implemented') })
  .put('/wiki/rest/api/audit/retention', sValidator('json', RetentionPeriodSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/wiki/rest/api/audit/since',
    sValidator(
      'query',
      z.object({
        number: z.coerce.bigint().pipe(z.int64()).default(3n).exactOptional(),
        units: z
          .enum([
            'NANOS',
            'MICROS',
            'MILLIS',
            'SECONDS',
            'MINUTES',
            'HOURS',
            'HALF_DAYS',
            'DAYS',
            'WEEKS',
            'MONTHS',
            'YEARS',
            'DECADES',
            'CENTURIES',
          ])
          .default('MONTHS')
          .exactOptional(),
        searchString: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(1000)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/archive',
    sValidator(
      'json',
      z.object({
        pages: z
          .array(
            z.object({
              id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'The `id` of the page to be archived.' }),
            }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/blueprint/instance/:draftId',
    sValidator('param', z.object({ draftId: z.string() })),
    sValidator(
      'query',
      z.object({
        status: z.string().default('draft').exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', ContentBlueprintDraftSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/blueprint/instance/:draftId',
    sValidator('param', z.object({ draftId: z.string() })),
    sValidator(
      'query',
      z.object({
        status: z.string().default('draft').exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', ContentBlueprintDraftSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/search',
    sValidator(
      'query',
      z.object({
        cql: z.string(),
        cqlcontext: z.string().exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/pageTree',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:pageId/move/:position/:targetId',
    sValidator(
      'param',
      z.object({
        pageId: z.string(),
        position: z.enum(['before', 'after', 'append']),
        targetId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/child/attachment',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ status: z.enum(['current', 'draft']).default('current').exactOptional() }),
    ),
    sValidator(
      'form',
      z.object({
        file: z
          .file()
          .meta({
            description:
              'The relative location and name of the attachment to be added to\nthe content.',
          }),
        comment: z
          .file()
          .meta({
            description:
              "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
          })
          .exactOptional(),
        minorEdit: z
          .file()
          .meta({
            description:
              "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/child/attachment',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ status: z.enum(['current', 'draft']).default('current').exactOptional() }),
    ),
    sValidator(
      'form',
      z.object({
        file: z
          .file()
          .meta({
            description:
              'The relative location and name of the attachment to be added to\nthe content.',
          }),
        comment: z
          .file()
          .meta({
            description:
              "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
          })
          .exactOptional(),
        minorEdit: z
          .file()
          .meta({
            description:
              "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/child/attachment/:attachmentId',
    sValidator('param', z.object({ id: z.string(), attachmentId: z.string() })),
    sValidator('json', AttachmentPropertiesUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/child/attachment/:attachmentId/data',
    sValidator('param', z.object({ id: z.string(), attachmentId: z.string() })),
    sValidator(
      'form',
      z.object({
        file: z
          .file()
          .meta({
            description:
              'The relative location and name of the attachment to be added to\nthe content.',
          }),
        comment: z
          .file()
          .meta({
            description:
              "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
          })
          .exactOptional(),
        minorEdit: z
          .file()
          .meta({
            description:
              "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/child/attachment/:attachmentId/download',
    sValidator('param', z.object({ id: z.string(), attachmentId: z.string() })),
    sValidator(
      'query',
      z.object({
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/descendant',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['attachment', 'comment', 'page'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/descendant/:type',
    sValidator(
      'param',
      z.object({ id: z.string(), type: z.enum(['page', 'comment', 'attachment']) }),
    ),
    sValidator(
      'query',
      z.object({
        depth: z
          .enum(['all', 'root', '<any positive integer argument in the range of 1 and 100>'])
          .default('all')
          .exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/history/:version/macro/id/:macroId',
    sValidator(
      'param',
      z.object({
        id: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        macroId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/history/:version/macro/id/:macroId/convert/:to',
    sValidator(
      'param',
      z.object({
        id: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        macroId: z.string(),
        to: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        spaceKeyContext: z.string().exactOptional(),
        embeddedContentRender: z
          .enum(['current', 'version-at-save'])
          .default('current')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/history/:version/macro/id/:macroId/convert/async/:to',
    sValidator(
      'param',
      z.object({
        id: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        macroId: z.string(),
        to: z.enum(['export_view', 'view', 'styled_view']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        allowCache: z.stringbool().default(false).exactOptional(),
        spaceKeyContext: z.string().exactOptional(),
        embeddedContentRender: z
          .enum(['current', 'version-at-save'])
          .default('current')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/label',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', z.xor([LabelCreateArraySchema, LabelCreateSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/label',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/label/:label',
    sValidator('param', z.object({ id: z.string(), label: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/notification/child-created',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(200)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/notification/created',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(200)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/pagehierarchy/copy',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CopyPageHierarchyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/copy',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', CopyPageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/permission/check',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ContentPermissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'restrictions.user',
                'read.restrictions.user',
                'update.restrictions.user',
                'restrictions.group',
                'read.restrictions.group',
                'update.restrictions.group',
                'content',
              ]),
            ),
          )
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/restriction',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'restrictions.user',
                'read.restrictions.user',
                'update.restrictions.user',
                'restrictions.group',
                'read.restrictions.group',
                'update.restrictions.group',
                'content',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', ContentRestrictionAddOrUpdateArraySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/restriction',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'restrictions.user',
                'read.restrictions.user',
                'update.restrictions.user',
                'restrictions.group',
                'read.restrictions.group',
                'update.restrictions.group',
                'content',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', ContentRestrictionAddOrUpdateArraySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/restriction',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'restrictions.user',
                'read.restrictions.user',
                'update.restrictions.user',
                'restrictions.group',
                'read.restrictions.group',
                'update.restrictions.group',
                'content',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction/byOperation',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['restrictions.user', 'restrictions.group', 'content'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey',
    sValidator('param', z.object({ id: z.string(), operationKey: z.enum(['read', 'update']) })),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['restrictions.user', 'restrictions.group', 'content'])),
          )
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/byGroupId/:groupId',
    sValidator(
      'param',
      z.object({ id: z.string(), operationKey: z.enum(['read', 'update']), groupId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/byGroupId/:groupId',
    sValidator(
      'param',
      z.object({ id: z.string(), operationKey: z.enum(['read', 'update']), groupId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/byGroupId/:groupId',
    sValidator(
      'param',
      z.object({ id: z.string(), operationKey: z.enum(['read', 'update']), groupId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/user',
    sValidator('param', z.object({ id: z.string(), operationKey: z.string() })),
    sValidator(
      'query',
      z.object({
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/user',
    sValidator('param', z.object({ id: z.string(), operationKey: z.string() })),
    sValidator(
      'query',
      z.object({
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/user',
    sValidator('param', z.object({ id: z.string(), operationKey: z.enum(['read', 'update']) })),
    sValidator(
      'query',
      z.object({
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/state',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        status: z.enum(['current', 'draft', 'archived']).default('current').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/state',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ status: z.enum(['current', 'draft']) })),
    sValidator('json', ContentStateRestInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/state',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ status: z.enum(['current', 'draft']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/state/available',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/version',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', VersionRestoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/version/:versionNumber',
    sValidator(
      'param',
      z.object({
        id: z.string(),
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/wiki/rest/api/content-states', (c) => { throw new Error('Not implemented') })
  .post(
    '/wiki/rest/api/contentbody/convert/async/:to',
    sValidator('param', z.object({ to: z.literal('export_view') })),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        spaceKeyContext: z.string().exactOptional(),
        contentIdContext: z.string().exactOptional(),
        allowCache: z.stringbool().default(false).exactOptional(),
        embeddedContentRender: z
          .enum(['current', 'version-at-save'])
          .default('current')
          .exactOptional(),
      }),
    ),
    sValidator('json', ContentBodyCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/contentbody/convert/async/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/contentbody/convert/async/bulk/tasks',
    sValidator(
      'query',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/contentbody/convert/async/bulk/tasks',
    sValidator('json', BulkContentBodyConversionInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/label',
    sValidator(
      'query',
      z.object({
        name: z.string(),
        type: z.enum(['page', 'blogpost', 'attachment', 'page_template']).exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(200)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/group',
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(200)
          .exactOptional(),
        accessType: z.enum(['user', 'admin', 'site-admin']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/wiki/rest/api/group', sValidator('json', GroupNameSchema), (c) => { throw new Error('Not implemented') })
  .get('/wiki/rest/api/group/by-id', sValidator('query', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/wiki/rest/api/group/by-id',
    sValidator('query', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/group/picker',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(200)
          .exactOptional(),
        shouldReturnTotalSize: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/group/:groupId/membersByGroupId',
    sValidator('param', z.object({ groupId: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(200)
          .exactOptional(),
        shouldReturnTotalSize: z.stringbool().default(false).exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['operations', 'personalSpace', 'isExternalCollaborator'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/group/userByGroupId',
    sValidator('query', z.object({ groupId: z.string() })),
    sValidator('json', AccountIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/group/userByGroupId',
    sValidator(
      'query',
      z.object({
        groupId: z.string(),
        accountId: z.string(),
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/longtask',
    sValidator(
      'query',
      z.object({
        key: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/wiki/rest/api/longtask/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType',
    sValidator(
      'param',
      z.object({
        relationName: z.string(),
        sourceType: z.enum(['user', 'content', 'space']),
        sourceKey: z.string(),
        targetType: z.enum(['user', 'content', 'space']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        sourceStatus: z.string().exactOptional(),
        targetStatus: z.string().exactOptional(),
        sourceVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        targetVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['relationData', 'source', 'target'])),
          )
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType/:targetKey',
    sValidator(
      'param',
      z.object({
        relationName: z.string(),
        sourceType: z.enum(['user', 'content', 'space']),
        sourceKey: z.string(),
        targetType: z.enum(['user', 'content', 'space']),
        targetKey: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        sourceStatus: z.string().exactOptional(),
        targetStatus: z.string().exactOptional(),
        sourceVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        targetVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['relationData', 'source', 'target'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType/:targetKey',
    sValidator(
      'param',
      z.object({
        relationName: z.string(),
        sourceType: z.enum(['user', 'content', 'space']),
        sourceKey: z.string(),
        targetType: z.enum(['user', 'content', 'space']),
        targetKey: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        sourceStatus: z.string().exactOptional(),
        targetStatus: z.string().exactOptional(),
        sourceVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        targetVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType/:targetKey',
    sValidator(
      'param',
      z.object({
        relationName: z.string(),
        sourceType: z.enum(['user', 'content', 'space']),
        sourceKey: z.string(),
        targetType: z.enum(['user', 'content', 'space']),
        targetKey: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        sourceStatus: z.string().exactOptional(),
        targetStatus: z.string().exactOptional(),
        sourceVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        targetVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/relation/:relationName/to/:targetType/:targetKey/from/:sourceType',
    sValidator(
      'param',
      z.object({
        relationName: z.string(),
        sourceType: z.enum(['user', 'content', 'space']),
        targetType: z.enum(['user', 'content', 'space']),
        targetKey: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        sourceStatus: z.string().exactOptional(),
        targetStatus: z.string().exactOptional(),
        sourceVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        targetVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['relationData', 'source', 'target'])),
          )
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/search',
    sValidator(
      'query',
      z.object({
        cql: z.string(),
        cqlcontext: z.string().exactOptional(),
        cursor: z.string().exactOptional(),
        next: z.stringbool().default(false).exactOptional(),
        prev: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(25)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        includeArchivedSpaces: z.stringbool().default(false).exactOptional(),
        excludeCurrentSpaces: z.stringbool().default(false).exactOptional(),
        excerpt: z
          .enum(['highlight', 'indexed', 'none', 'highlight_unescaped', 'indexed_unescaped'])
          .default('highlight')
          .exactOptional(),
        sitePermissionTypeFilter: z
          .enum(['all', 'externalCollaborator', 'none'])
          .default('none')
          .exactOptional(),
        _: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/search/user',
    sValidator(
      'query',
      z.object({
        cql: z.string(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(25)
          .exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sitePermissionTypeFilter: z
          .enum(['all', 'externalCollaborator', 'none'])
          .default('none')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/settings/lookandfeel',
    sValidator('query', z.object({ spaceKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/settings/lookandfeel',
    sValidator('json', LookAndFeelSelectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/settings/lookandfeel/custom',
    sValidator('query', z.object({ spaceKey: z.string().exactOptional() })),
    sValidator('json', LookAndFeelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/settings/lookandfeel/custom',
    sValidator('query', z.object({ spaceKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/wiki/rest/api/settings/systemInfo', (c) => { throw new Error('Not implemented') })
  .get(
    '/wiki/rest/api/settings/theme',
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/wiki/rest/api/settings/theme/selected', (c) => { throw new Error('Not implemented') })
  .get(
    '/wiki/rest/api/settings/theme/:themeKey',
    sValidator('param', z.object({ themeKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/wiki/rest/api/space', sValidator('json', SpaceCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/wiki/rest/api/space/_private', sValidator('json', SpaceCreateSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/wiki/rest/api/space/:spaceKey',
    sValidator('param', z.object({ spaceKey: z.string() })),
    sValidator('json', SpaceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/space/:spaceKey',
    sValidator('param', z.object({ spaceKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/space/:spaceKey/permission',
    sValidator('param', z.object({ spaceKey: z.string() })),
    sValidator('json', SpacePermissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/space/:spaceKey/permission/custom-content',
    sValidator('param', z.object({ spaceKey: z.string() })),
    sValidator('json', SpacePermissionCustomContentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/space/:spaceKey/permission/:id',
    sValidator(
      'param',
      z.object({
        spaceKey: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/settings',
    sValidator('param', z.object({ spaceKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/space/:spaceKey/settings',
    sValidator('param', z.object({ spaceKey: z.string() })),
    sValidator('json', SpaceSettingsUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/state',
    sValidator('param', z.object({ spaceKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/state/settings',
    sValidator('param', z.object({ spaceKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/state/content',
    sValidator('param', z.object({ spaceKey: z.string() })),
    sValidator(
      'query',
      z.object({
        'state-id': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(100),
          )
          .default(25)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/theme',
    sValidator('param', z.object({ spaceKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/space/:spaceKey/theme',
    sValidator('param', z.object({ spaceKey: z.string() })),
    sValidator('json', ThemeUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/space/:spaceKey/theme',
    sValidator('param', z.object({ spaceKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/watch',
    sValidator('param', z.object({ spaceKey: z.string() })),
    sValidator(
      'query',
      z.object({ start: z.string().exactOptional(), limit: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/label',
    sValidator('param', z.object({ spaceKey: z.string() })),
    sValidator(
      'query',
      z.object({
        prefix: z.enum(['global', 'my', 'team']).exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(200)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/space/:spaceKey/label',
    sValidator('param', z.object({ spaceKey: z.string() })),
    sValidator('json', z.array(LabelCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/space/:spaceKey/label',
    sValidator('param', z.object({ spaceKey: z.string() })),
    sValidator('query', z.object({ name: z.string(), prefix: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/wiki/rest/api/template', sValidator('json', ContentTemplateUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post('/wiki/rest/api/template', sValidator('json', ContentTemplateCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/wiki/rest/api/template/blueprint',
    sValidator(
      'query',
      z.object({
        spaceKey: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(25)
          .exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['body', 'body.storage'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/template/page',
    sValidator(
      'query',
      z.object({
        spaceKey: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(25)
          .exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['body', 'body.storage'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/template/:contentTemplateId',
    sValidator('param', z.object({ contentTemplateId: z.string() })),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['body', 'body.storage'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/template/:contentTemplateId',
    sValidator('param', z.object({ contentTemplateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user',
    sValidator(
      'query',
      z.object({
        accountId: z.string(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['operations', 'personalSpace', 'isExternalCollaborator'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/anonymous',
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('operations')),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/current',
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['operations', 'personalSpace', 'isExternalCollaborator'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/memberof',
    sValidator(
      'query',
      z.object({
        accountId: z.string(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(200)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/bulk',
    sValidator(
      'query',
      z.object({
        accountId: z.string(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['operations', 'personalSpace', 'isExternalCollaborator'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/watch/content/:contentId',
    sValidator('param', z.object({ contentId: z.string() })),
    sValidator(
      'query',
      z.object({
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/user/watch/content/:contentId',
    sValidator('param', z.object({ contentId: z.string() })),
    sValidator(
      'query',
      z.object({
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/user/watch/content/:contentId',
    sValidator('param', z.object({ contentId: z.string() })),
    sValidator(
      'query',
      z.object({
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-atlassian-token': z.string().default('no-check') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/watch/label/:labelName',
    sValidator('param', z.object({ labelName: z.string() })),
    sValidator(
      'query',
      z.object({
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/user/watch/label/:labelName',
    sValidator('param', z.object({ labelName: z.string() })),
    sValidator(
      'query',
      z.object({
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-atlassian-token': z.string().default('no-check') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/user/watch/label/:labelName',
    sValidator('param', z.object({ labelName: z.string() })),
    sValidator(
      'query',
      z.object({
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/watch/space/:spaceKey',
    sValidator('param', z.object({ spaceKey: z.string() })),
    sValidator(
      'query',
      z.object({
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/user/watch/space/:spaceKey',
    sValidator('param', z.object({ spaceKey: z.string() })),
    sValidator(
      'query',
      z.object({
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-atlassian-token': z.string().default('no-check') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/user/watch/space/:spaceKey',
    sValidator('param', z.object({ spaceKey: z.string() })),
    sValidator(
      'query',
      z.object({
        key: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/email',
    sValidator('query', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/email/bulk',
    sValidator(
      'query',
      z.object({
        accountId: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/wiki/rest/atlassian-connect/1/app/module/dynamic', (c) => { throw new Error('Not implemented') })
  .post('/wiki/rest/atlassian-connect/1/app/module/dynamic', (c) => { throw new Error('Not implemented') })
  .delete(
    '/wiki/rest/atlassian-connect/1/app/module/dynamic',
    sValidator(
      'query',
      z.object({
        moduleKey: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/analytics/content/:contentId/views',
    sValidator('param', z.object({ contentId: z.string() })),
    sValidator('query', z.object({ fromDate: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/analytics/content/:contentId/viewers',
    sValidator('param', z.object({ contentId: z.string() })),
    sValidator('query', z.object({ fromDate: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/:userId/property',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(25),
          )
          .default(5)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/:userId/property/:key',
    sValidator(
      'param',
      z.object({ userId: z.string(), key: z.string().regex(/^[-_a-zA-Z0-9]+$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/user/:userId/property/:key',
    sValidator(
      'param',
      z.object({ userId: z.string(), key: z.string().regex(/^[-_a-zA-Z0-9]+$/) }),
    ),
    sValidator('json', UserPropertyUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/user/:userId/property/:key',
    sValidator(
      'param',
      z.object({ userId: z.string(), key: z.string().regex(/^[-_a-zA-Z0-9]+$/) }),
    ),
    sValidator('json', UserPropertyCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/user/:userId/property/:key',
    sValidator(
      'param',
      z.object({ userId: z.string(), key: z.string().regex(/^[-_a-zA-Z0-9]+$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
