import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        searchString: v.optional(v.string()),
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/wiki/rest/api/audit', sValidator('json', AuditRecordCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/wiki/rest/api/audit/export',
    sValidator(
      'query',
      v.object({
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        searchString: v.optional(v.string()),
        format: v.optional(v.picklist(['csv', 'zip']), 'csv'),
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
      v.object({
        number: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '3',
        ),
        units: v.optional(
          v.picklist([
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
          ]),
          'MONTHS',
        ),
        searchString: v.optional(v.string()),
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/archive',
    sValidator(
      'json',
      v.partial(
        v.object({
          pages: v.array(
            v.object({
              id: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('The `id` of the page to be archived.'),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/blueprint/instance/:draftId',
    sValidator('param', v.object({ draftId: v.string() })),
    sValidator(
      'query',
      v.object({
        status: v.optional(v.string(), 'draft'),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    sValidator('json', ContentBlueprintDraftSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/blueprint/instance/:draftId',
    sValidator('param', v.object({ draftId: v.string() })),
    sValidator(
      'query',
      v.object({
        status: v.optional(v.string(), 'draft'),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    sValidator('json', ContentBlueprintDraftSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/search',
    sValidator(
      'query',
      v.object({
        cql: v.string(),
        cqlcontext: v.optional(v.string()),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/pageTree',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:pageId/move/:position/:targetId',
    sValidator(
      'param',
      v.object({
        pageId: v.string(),
        position: v.picklist(['before', 'after', 'append']),
        targetId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/child/attachment',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({ status: v.optional(v.picklist(['current', 'draft']), 'current') }),
    ),
    sValidator(
      'form',
      v.object({
        file: v.pipe(
          v.file(),
          v.description(
            'The relative location and name of the attachment to be added to\nthe content.',
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.file(),
            v.description(
              "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
            ),
          ),
        ),
        minorEdit: v.pipe(
          v.file(),
          v.description(
            "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/child/attachment',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({ status: v.optional(v.picklist(['current', 'draft']), 'current') }),
    ),
    sValidator(
      'form',
      v.object({
        file: v.pipe(
          v.file(),
          v.description(
            'The relative location and name of the attachment to be added to\nthe content.',
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.file(),
            v.description(
              "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
            ),
          ),
        ),
        minorEdit: v.pipe(
          v.file(),
          v.description(
            "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/child/attachment/:attachmentId',
    sValidator('param', v.object({ id: v.string(), attachmentId: v.string() })),
    sValidator('json', AttachmentPropertiesUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/child/attachment/:attachmentId/data',
    sValidator('param', v.object({ id: v.string(), attachmentId: v.string() })),
    sValidator(
      'form',
      v.object({
        file: v.pipe(
          v.file(),
          v.description(
            'The relative location and name of the attachment to be added to\nthe content.',
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.file(),
            v.description(
              "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
            ),
          ),
        ),
        minorEdit: v.pipe(
          v.file(),
          v.description(
            "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/child/attachment/:attachmentId/download',
    sValidator('param', v.object({ id: v.string(), attachmentId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          version: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/descendant',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['attachment', 'comment', 'page'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/descendant/:type',
    sValidator(
      'param',
      v.object({ id: v.string(), type: v.picklist(['page', 'comment', 'attachment']) }),
    ),
    sValidator(
      'query',
      v.object({
        depth: v.optional(
          v.picklist(['all', 'root', '<any positive integer argument in the range of 1 and 100>']),
          'all',
        ),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/history/:version/macro/id/:macroId',
    sValidator(
      'param',
      v.object({
        id: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        macroId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/history/:version/macro/id/:macroId/convert/:to',
    sValidator(
      'param',
      v.object({
        id: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        macroId: v.string(),
        to: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        spaceKeyContext: v.optional(v.string()),
        embeddedContentRender: v.optional(v.picklist(['current', 'version-at-save']), 'current'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/history/:version/macro/id/:macroId/convert/async/:to',
    sValidator(
      'param',
      v.object({
        id: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        macroId: v.string(),
        to: v.picklist(['export_view', 'view', 'styled_view']),
      }),
    ),
    sValidator(
      'query',
      v.object({
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        allowCache: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        spaceKeyContext: v.optional(v.string()),
        embeddedContentRender: v.optional(v.picklist(['current', 'version-at-save']), 'current'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/label',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', v.union([LabelCreateArraySchema, LabelCreateSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/label',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/label/:label',
    sValidator('param', v.object({ id: v.string(), label: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/notification/child-created',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/notification/created',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/pagehierarchy/copy',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', CopyPageHierarchyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/copy',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator('json', CopyPageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/permission/check',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ContentPermissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'restrictions.user',
                'read.restrictions.user',
                'update.restrictions.user',
                'restrictions.group',
                'read.restrictions.group',
                'update.restrictions.group',
                'content',
              ]),
            ),
          ),
        ),
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/restriction',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'restrictions.user',
                'read.restrictions.user',
                'update.restrictions.user',
                'restrictions.group',
                'read.restrictions.group',
                'update.restrictions.group',
                'content',
              ]),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', ContentRestrictionAddOrUpdateArraySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/restriction',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'restrictions.user',
                'read.restrictions.user',
                'update.restrictions.user',
                'restrictions.group',
                'read.restrictions.group',
                'update.restrictions.group',
                'content',
              ]),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', ContentRestrictionAddOrUpdateArraySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/restriction',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'restrictions.user',
                'read.restrictions.user',
                'update.restrictions.user',
                'restrictions.group',
                'read.restrictions.group',
                'update.restrictions.group',
                'content',
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction/byOperation',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['restrictions.user', 'restrictions.group', 'content'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey',
    sValidator('param', v.object({ id: v.string(), operationKey: v.picklist(['read', 'update']) })),
    sValidator(
      'query',
      v.object({
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['restrictions.user', 'restrictions.group', 'content'])),
          ),
        ),
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/byGroupId/:groupId',
    sValidator(
      'param',
      v.object({
        id: v.string(),
        operationKey: v.picklist(['read', 'update']),
        groupId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/byGroupId/:groupId',
    sValidator(
      'param',
      v.object({
        id: v.string(),
        operationKey: v.picklist(['read', 'update']),
        groupId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/byGroupId/:groupId',
    sValidator(
      'param',
      v.object({
        id: v.string(),
        operationKey: v.picklist(['read', 'update']),
        groupId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/user',
    sValidator('param', v.object({ id: v.string(), operationKey: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ key: v.string(), username: v.string(), accountId: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/user',
    sValidator('param', v.object({ id: v.string(), operationKey: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ key: v.string(), username: v.string(), accountId: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/user',
    sValidator('param', v.object({ id: v.string(), operationKey: v.picklist(['read', 'update']) })),
    sValidator(
      'query',
      v.partial(v.object({ key: v.string(), username: v.string(), accountId: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/state',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({ status: v.optional(v.picklist(['current', 'draft', 'archived']), 'current') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/state',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.object({ status: v.picklist(['current', 'draft']) })),
    sValidator('json', ContentStateRestInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/state',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ status: v.picklist(['current', 'draft']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/state/available',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/version',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator('json', VersionRestoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/version/:versionNumber',
    sValidator(
      'param',
      v.object({
        id: v.string(),
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/wiki/rest/api/content-states', (c) => { throw new Error('Not implemented') })
  .post(
    '/wiki/rest/api/contentbody/convert/async/:to',
    sValidator('param', v.object({ to: v.literal('export_view') })),
    sValidator(
      'query',
      v.object({
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        spaceKeyContext: v.optional(v.string()),
        contentIdContext: v.optional(v.string()),
        allowCache: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        embeddedContentRender: v.optional(v.picklist(['current', 'version-at-save']), 'current'),
      }),
    ),
    sValidator('json', ContentBodyCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/contentbody/convert/async/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/contentbody/convert/async/bulk/tasks',
    sValidator(
      'query',
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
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
      v.object({
        name: v.string(),
        type: v.optional(v.picklist(['page', 'blogpost', 'attachment', 'page_template'])),
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/group',
    sValidator(
      'query',
      v.object({
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
        accessType: v.optional(v.picklist(['user', 'admin', 'site-admin'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/wiki/rest/api/group', sValidator('json', GroupNameSchema), (c) => { throw new Error('Not implemented') })
  .get('/wiki/rest/api/group/by-id', sValidator('query', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/wiki/rest/api/group/by-id',
    sValidator('query', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/group/picker',
    sValidator(
      'query',
      v.object({
        query: v.string(),
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
        shouldReturnTotalSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/group/:groupId/membersByGroupId',
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator(
      'query',
      v.object({
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
        shouldReturnTotalSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['operations', 'personalSpace', 'isExternalCollaborator'])),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/group/userByGroupId',
    sValidator('query', v.object({ groupId: v.string() })),
    sValidator('json', AccountIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/group/userByGroupId',
    sValidator(
      'query',
      v.object({
        groupId: v.string(),
        accountId: v.string(),
        key: v.optional(v.string()),
        username: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/longtask',
    sValidator(
      'query',
      v.object({
        key: v.optional(v.string()),
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/wiki/rest/api/longtask/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType',
    sValidator(
      'param',
      v.object({
        relationName: v.string(),
        sourceType: v.picklist(['user', 'content', 'space']),
        sourceKey: v.string(),
        targetType: v.picklist(['user', 'content', 'space']),
      }),
    ),
    sValidator(
      'query',
      v.object({
        sourceStatus: v.optional(v.string()),
        targetStatus: v.optional(v.string()),
        sourceVersion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        targetVersion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['relationData', 'source', 'target'])),
          ),
        ),
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType/:targetKey',
    sValidator(
      'param',
      v.object({
        relationName: v.string(),
        sourceType: v.picklist(['user', 'content', 'space']),
        sourceKey: v.string(),
        targetType: v.picklist(['user', 'content', 'space']),
        targetKey: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          sourceStatus: v.string(),
          targetStatus: v.string(),
          sourceVersion: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          targetVersion: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['relationData', 'source', 'target'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType/:targetKey',
    sValidator(
      'param',
      v.object({
        relationName: v.string(),
        sourceType: v.picklist(['user', 'content', 'space']),
        sourceKey: v.string(),
        targetType: v.picklist(['user', 'content', 'space']),
        targetKey: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          sourceStatus: v.string(),
          targetStatus: v.string(),
          sourceVersion: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          targetVersion: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType/:targetKey',
    sValidator(
      'param',
      v.object({
        relationName: v.string(),
        sourceType: v.picklist(['user', 'content', 'space']),
        sourceKey: v.string(),
        targetType: v.picklist(['user', 'content', 'space']),
        targetKey: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          sourceStatus: v.string(),
          targetStatus: v.string(),
          sourceVersion: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          targetVersion: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/relation/:relationName/to/:targetType/:targetKey/from/:sourceType',
    sValidator(
      'param',
      v.object({
        relationName: v.string(),
        sourceType: v.picklist(['user', 'content', 'space']),
        targetType: v.picklist(['user', 'content', 'space']),
        targetKey: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        sourceStatus: v.optional(v.string()),
        targetStatus: v.optional(v.string()),
        sourceVersion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        targetVersion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['relationData', 'source', 'target'])),
          ),
        ),
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/search',
    sValidator(
      'query',
      v.object({
        cql: v.string(),
        cqlcontext: v.optional(v.string()),
        cursor: v.optional(v.string()),
        next: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        prev: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        includeArchivedSpaces: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        excludeCurrentSpaces: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        excerpt: v.optional(
          v.picklist(['highlight', 'indexed', 'none', 'highlight_unescaped', 'indexed_unescaped']),
          'highlight',
        ),
        sitePermissionTypeFilter: v.optional(
          v.picklist(['all', 'externalCollaborator', 'none']),
          'none',
        ),
        _: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/search/user',
    sValidator(
      'query',
      v.object({
        cql: v.string(),
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sitePermissionTypeFilter: v.optional(
          v.picklist(['all', 'externalCollaborator', 'none']),
          'none',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/settings/lookandfeel',
    sValidator('query', v.partial(v.object({ spaceKey: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/settings/lookandfeel',
    sValidator('json', LookAndFeelSelectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/settings/lookandfeel/custom',
    sValidator('query', v.partial(v.object({ spaceKey: v.string() }))),
    sValidator('json', LookAndFeelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/settings/lookandfeel/custom',
    sValidator('query', v.partial(v.object({ spaceKey: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/wiki/rest/api/settings/systemInfo', (c) => { throw new Error('Not implemented') })
  .get(
    '/wiki/rest/api/settings/theme',
    sValidator(
      'query',
      v.object({
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/wiki/rest/api/settings/theme/selected', (c) => { throw new Error('Not implemented') })
  .get(
    '/wiki/rest/api/settings/theme/:themeKey',
    sValidator('param', v.object({ themeKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/wiki/rest/api/space', sValidator('json', SpaceCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/wiki/rest/api/space/_private', sValidator('json', SpaceCreateSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/wiki/rest/api/space/:spaceKey',
    sValidator('param', v.object({ spaceKey: v.string() })),
    sValidator('json', SpaceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/space/:spaceKey',
    sValidator('param', v.object({ spaceKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/space/:spaceKey/permission',
    sValidator('param', v.object({ spaceKey: v.string() })),
    sValidator('json', SpacePermissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/space/:spaceKey/permission/custom-content',
    sValidator('param', v.object({ spaceKey: v.string() })),
    sValidator('json', SpacePermissionCustomContentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/space/:spaceKey/permission/:id',
    sValidator(
      'param',
      v.object({
        spaceKey: v.string(),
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
    '/wiki/rest/api/space/:spaceKey/settings',
    sValidator('param', v.object({ spaceKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/space/:spaceKey/settings',
    sValidator('param', v.object({ spaceKey: v.string() })),
    sValidator('json', SpaceSettingsUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/state',
    sValidator('param', v.object({ spaceKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/state/settings',
    sValidator('param', v.object({ spaceKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/state/content',
    sValidator('param', v.object({ spaceKey: v.string() })),
    sValidator(
      'query',
      v.object({
        'state-id': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/theme',
    sValidator('param', v.object({ spaceKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/space/:spaceKey/theme',
    sValidator('param', v.object({ spaceKey: v.string() })),
    sValidator('json', ThemeUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/space/:spaceKey/theme',
    sValidator('param', v.object({ spaceKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/watch',
    sValidator('param', v.object({ spaceKey: v.string() })),
    sValidator('query', v.partial(v.object({ start: v.string(), limit: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/label',
    sValidator('param', v.object({ spaceKey: v.string() })),
    sValidator(
      'query',
      v.object({
        prefix: v.optional(v.picklist(['global', 'my', 'team'])),
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/space/:spaceKey/label',
    sValidator('param', v.object({ spaceKey: v.string() })),
    sValidator('json', v.array(LabelCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/space/:spaceKey/label',
    sValidator('param', v.object({ spaceKey: v.string() })),
    sValidator('query', v.object({ name: v.string(), prefix: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/wiki/rest/api/template', sValidator('json', ContentTemplateUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post('/wiki/rest/api/template', sValidator('json', ContentTemplateCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/wiki/rest/api/template/blueprint',
    sValidator(
      'query',
      v.object({
        spaceKey: v.optional(v.string()),
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['body', 'body.storage'])),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/template/page',
    sValidator(
      'query',
      v.object({
        spaceKey: v.optional(v.string()),
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['body', 'body.storage'])),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/template/:contentTemplateId',
    sValidator('param', v.object({ contentTemplateId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['body', 'body.storage'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/template/:contentTemplateId',
    sValidator('param', v.object({ contentTemplateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user',
    sValidator(
      'query',
      v.object({
        accountId: v.string(),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['operations', 'personalSpace', 'isExternalCollaborator'])),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/anonymous',
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('operations')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/current',
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['operations', 'personalSpace', 'isExternalCollaborator'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/memberof',
    sValidator(
      'query',
      v.object({
        accountId: v.string(),
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/bulk',
    sValidator(
      'query',
      v.object({
        accountId: v.string(),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['operations', 'personalSpace', 'isExternalCollaborator'])),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/watch/content/:contentId',
    sValidator('param', v.object({ contentId: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ key: v.string(), username: v.string(), accountId: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/user/watch/content/:contentId',
    sValidator('param', v.object({ contentId: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ key: v.string(), username: v.string(), accountId: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/user/watch/content/:contentId',
    sValidator('param', v.object({ contentId: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ key: v.string(), username: v.string(), accountId: v.string() })),
    ),
    sValidator('header', v.object({ 'x-atlassian-token': v.optional(v.string(), 'no-check') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/watch/label/:labelName',
    sValidator('param', v.object({ labelName: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ key: v.string(), username: v.string(), accountId: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/user/watch/label/:labelName',
    sValidator('param', v.object({ labelName: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ key: v.string(), username: v.string(), accountId: v.string() })),
    ),
    sValidator('header', v.object({ 'x-atlassian-token': v.optional(v.string(), 'no-check') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/user/watch/label/:labelName',
    sValidator('param', v.object({ labelName: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ key: v.string(), username: v.string(), accountId: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/watch/space/:spaceKey',
    sValidator('param', v.object({ spaceKey: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ key: v.string(), username: v.string(), accountId: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/user/watch/space/:spaceKey',
    sValidator('param', v.object({ spaceKey: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ key: v.string(), username: v.string(), accountId: v.string() })),
    ),
    sValidator('header', v.object({ 'x-atlassian-token': v.optional(v.string(), 'no-check') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/user/watch/space/:spaceKey',
    sValidator('param', v.object({ spaceKey: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ key: v.string(), username: v.string(), accountId: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/email',
    sValidator('query', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/email/bulk',
    sValidator(
      'query',
      v.object({
        accountId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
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
      v.object({
        moduleKey: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/analytics/content/:contentId/views',
    sValidator('param', v.object({ contentId: v.string() })),
    sValidator('query', v.partial(v.object({ fromDate: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/analytics/content/:contentId/viewers',
    sValidator('param', v.object({ contentId: v.string() })),
    sValidator('query', v.partial(v.object({ fromDate: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/:userId/property',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'query',
      v.object({
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 25 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(25),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/:userId/property/:key',
    sValidator(
      'param',
      v.object({ userId: v.string(), key: v.pipe(v.string(), v.regex(/^[-_a-zA-Z0-9]+$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/user/:userId/property/:key',
    sValidator(
      'param',
      v.object({ userId: v.string(), key: v.pipe(v.string(), v.regex(/^[-_a-zA-Z0-9]+$/)) }),
    ),
    sValidator('json', UserPropertyUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/user/:userId/property/:key',
    sValidator(
      'param',
      v.object({ userId: v.string(), key: v.pipe(v.string(), v.regex(/^[-_a-zA-Z0-9]+$/)) }),
    ),
    sValidator('json', UserPropertyCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/user/:userId/property/:key',
    sValidator(
      'param',
      v.object({ userId: v.string(), key: v.pipe(v.string(), v.regex(/^[-_a-zA-Z0-9]+$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
