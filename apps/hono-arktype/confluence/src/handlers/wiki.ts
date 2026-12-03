import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'startDate?': 'string',
        'endDate?': 'string',
        'searchString?': 'string',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/wiki/rest/api/audit', sValidator('json', AuditRecordCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/wiki/rest/api/audit/export',
    sValidator(
      'query',
      type({
        'startDate?': 'string',
        'endDate?': 'string',
        'searchString?': 'string',
        'format?': "'csv' | 'zip'",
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
      type({
        'number?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'units?':
          "'NANOS' | 'MICROS' | 'MILLIS' | 'SECONDS' | 'MINUTES' | 'HOURS' | 'HALF_DAYS' | 'DAYS' | 'WEEKS' | 'MONTHS' | 'YEARS' | 'DECADES' | 'CENTURIES'",
        'searchString?': 'string',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/archive',
    sValidator(
      'json',
      type({
        'pages?': type(
          type({
            id: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The `id` of the page to be archived.'),
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/blueprint/instance/:draftId',
    sValidator('param', type({ draftId: 'string' })),
    sValidator(
      'query',
      type({
        'status?': 'string',
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', ContentBlueprintDraftSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/blueprint/instance/:draftId',
    sValidator('param', type({ draftId: 'string' })),
    sValidator(
      'query',
      type({
        'status?': 'string',
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', ContentBlueprintDraftSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/search',
    sValidator(
      'query',
      type({
        cql: 'string',
        'cqlcontext?': 'string',
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/pageTree',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:pageId/move/:position/:targetId',
    sValidator(
      'param',
      type({ pageId: 'string', position: "'before' | 'after' | 'append'", targetId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/child/attachment',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'status?': "'current' | 'draft'" })),
    sValidator(
      'form',
      type({
        file: type('File').describe(
          'The relative location and name of the attachment to be added to\nthe content.',
        ),
        'comment?': type('File').describe(
          "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
        ),
        minorEdit: type('File').describe(
          "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/child/attachment',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'status?': "'current' | 'draft'" })),
    sValidator(
      'form',
      type({
        file: type('File').describe(
          'The relative location and name of the attachment to be added to\nthe content.',
        ),
        'comment?': type('File').describe(
          "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
        ),
        minorEdit: type('File').describe(
          "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/child/attachment/:attachmentId',
    sValidator('param', type({ id: 'string', attachmentId: 'string' })),
    sValidator('json', AttachmentPropertiesUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/child/attachment/:attachmentId/data',
    sValidator('param', type({ id: 'string', attachmentId: 'string' })),
    sValidator(
      'form',
      type({
        file: type('File').describe(
          'The relative location and name of the attachment to be added to\nthe content.',
        ),
        'comment?': type('File').describe(
          "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
        ),
        minorEdit: type('File').describe(
          "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/child/attachment/:attachmentId/download',
    sValidator('param', type({ id: 'string', attachmentId: 'string' })),
    sValidator(
      'query',
      type({
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/descendant',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'attachment' | 'comment' | 'page'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/descendant/:type',
    sValidator('param', type({ id: 'string', type: "'page' | 'comment' | 'attachment'" })),
    sValidator(
      'query',
      type({
        'depth?': "'all' | 'root' | '<any positive integer argument in the range of 1 and 100>'",
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/history/:version/macro/id/:macroId',
    sValidator(
      'param',
      type({
        id: 'string',
        version: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        macroId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/history/:version/macro/id/:macroId/convert/:to',
    sValidator(
      'param',
      type({
        id: 'string',
        version: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        macroId: 'string',
        to: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'spaceKeyContext?': 'string',
        'embeddedContentRender?': "'current' | 'version-at-save'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/history/:version/macro/id/:macroId/convert/async/:to',
    sValidator(
      'param',
      type({
        id: 'string',
        version: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        macroId: 'string',
        to: "'export_view' | 'view' | 'styled_view'",
      }),
    ),
    sValidator(
      'query',
      type({
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'allowCache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'spaceKeyContext?': 'string',
        'embeddedContentRender?': "'current' | 'version-at-save'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/label',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type(LabelCreateArraySchema).or(LabelCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/label',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/label/:label',
    sValidator('param', type({ id: 'string', label: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/notification/child-created',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/notification/created',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/pagehierarchy/copy',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', CopyPageHierarchyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/copy',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', CopyPageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/permission/check',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ContentPermissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'restrictions.user' | 'read.restrictions.user' | 'update.restrictions.user' | 'restrictions.group' | 'read.restrictions.group' | 'update.restrictions.group' | 'content'",
          ).array(),
        ),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/restriction',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'restrictions.user' | 'read.restrictions.user' | 'update.restrictions.user' | 'restrictions.group' | 'read.restrictions.group' | 'update.restrictions.group' | 'content'",
          ).array(),
        ),
      }),
    ),
    sValidator('json', ContentRestrictionAddOrUpdateArraySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/restriction',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'restrictions.user' | 'read.restrictions.user' | 'update.restrictions.user' | 'restrictions.group' | 'read.restrictions.group' | 'update.restrictions.group' | 'content'",
          ).array(),
        ),
      }),
    ),
    sValidator('json', ContentRestrictionAddOrUpdateArraySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/restriction',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'restrictions.user' | 'read.restrictions.user' | 'update.restrictions.user' | 'restrictions.group' | 'read.restrictions.group' | 'update.restrictions.group' | 'content'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction/byOperation',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'restrictions.user' | 'restrictions.group' | 'content'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey',
    sValidator('param', type({ id: 'string', operationKey: "'read' | 'update'" })),
    sValidator(
      'query',
      type({
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'restrictions.user' | 'restrictions.group' | 'content'").array(),
        ),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/byGroupId/:groupId',
    sValidator(
      'param',
      type({ id: 'string', operationKey: "'read' | 'update'", groupId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/byGroupId/:groupId',
    sValidator(
      'param',
      type({ id: 'string', operationKey: "'read' | 'update'", groupId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/byGroupId/:groupId',
    sValidator(
      'param',
      type({ id: 'string', operationKey: "'read' | 'update'", groupId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/user',
    sValidator('param', type({ id: 'string', operationKey: 'string' })),
    sValidator('query', type({ 'key?': 'string', 'username?': 'string', 'accountId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/user',
    sValidator('param', type({ id: 'string', operationKey: 'string' })),
    sValidator('query', type({ 'key?': 'string', 'username?': 'string', 'accountId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/user',
    sValidator('param', type({ id: 'string', operationKey: "'read' | 'update'" })),
    sValidator('query', type({ 'key?': 'string', 'username?': 'string', 'accountId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/state',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'status?': "'current' | 'draft' | 'archived'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/state',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ status: "'current' | 'draft'" })),
    sValidator('json', ContentStateRestInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/state',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'status?': "'current' | 'draft'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/state/available',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/version',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', VersionRestoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/version/:versionNumber',
    sValidator(
      'param',
      type({
        id: 'string',
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/wiki/rest/api/content-states', (c) => { throw new Error('Not implemented') })
  .post(
    '/wiki/rest/api/contentbody/convert/async/:to',
    sValidator('param', type({ to: "'export_view'" })),
    sValidator(
      'query',
      type({
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'spaceKeyContext?': 'string',
        'contentIdContext?': 'string',
        'allowCache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'embeddedContentRender?': "'current' | 'version-at-save'",
      }),
    ),
    sValidator('json', ContentBodyCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/contentbody/convert/async/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/contentbody/convert/async/bulk/tasks',
    sValidator(
      'query',
      type({
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
      type({
        name: 'string',
        'type?': "'page' | 'blogpost' | 'attachment' | 'page_template'",
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/group',
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'accessType?': "'user' | 'admin' | 'site-admin'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/wiki/rest/api/group', sValidator('json', GroupNameSchema), (c) => { throw new Error('Not implemented') })
  .get('/wiki/rest/api/group/by-id', sValidator('query', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/wiki/rest/api/group/by-id', sValidator('query', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/wiki/rest/api/group/picker',
    sValidator(
      'query',
      type({
        query: 'string',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'shouldReturnTotalSize?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/group/:groupId/membersByGroupId',
    sValidator('param', type({ groupId: 'string' })),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'shouldReturnTotalSize?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'operations' | 'personalSpace' | 'isExternalCollaborator'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/group/userByGroupId',
    sValidator('query', type({ groupId: 'string' })),
    sValidator('json', AccountIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/group/userByGroupId',
    sValidator(
      'query',
      type({ groupId: 'string', accountId: 'string', 'key?': 'string', 'username?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/longtask',
    sValidator(
      'query',
      type({
        'key?': 'string',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/wiki/rest/api/longtask/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType',
    sValidator(
      'param',
      type({
        relationName: 'string',
        sourceType: "'user' | 'content' | 'space'",
        sourceKey: 'string',
        targetType: "'user' | 'content' | 'space'",
      }),
    ),
    sValidator(
      'query',
      type({
        'sourceStatus?': 'string',
        'targetStatus?': 'string',
        'sourceVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'targetVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'relationData' | 'source' | 'target'").array(),
        ),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType/:targetKey',
    sValidator(
      'param',
      type({
        relationName: 'string',
        sourceType: "'user' | 'content' | 'space'",
        sourceKey: 'string',
        targetType: "'user' | 'content' | 'space'",
        targetKey: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'sourceStatus?': 'string',
        'targetStatus?': 'string',
        'sourceVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'targetVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'relationData' | 'source' | 'target'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType/:targetKey',
    sValidator(
      'param',
      type({
        relationName: 'string',
        sourceType: "'user' | 'content' | 'space'",
        sourceKey: 'string',
        targetType: "'user' | 'content' | 'space'",
        targetKey: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'sourceStatus?': 'string',
        'targetStatus?': 'string',
        'sourceVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'targetVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType/:targetKey',
    sValidator(
      'param',
      type({
        relationName: 'string',
        sourceType: "'user' | 'content' | 'space'",
        sourceKey: 'string',
        targetType: "'user' | 'content' | 'space'",
        targetKey: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'sourceStatus?': 'string',
        'targetStatus?': 'string',
        'sourceVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'targetVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/relation/:relationName/to/:targetType/:targetKey/from/:sourceType',
    sValidator(
      'param',
      type({
        relationName: 'string',
        sourceType: "'user' | 'content' | 'space'",
        targetType: "'user' | 'content' | 'space'",
        targetKey: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'sourceStatus?': 'string',
        'targetStatus?': 'string',
        'sourceVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'targetVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'relationData' | 'source' | 'target'").array(),
        ),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/search',
    sValidator(
      'query',
      type({
        cql: 'string',
        'cqlcontext?': 'string',
        'cursor?': 'string',
        'next?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'prev?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'includeArchivedSpaces?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'excludeCurrentSpaces?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'excerpt?':
          "'highlight' | 'indexed' | 'none' | 'highlight_unescaped' | 'indexed_unescaped'",
        'sitePermissionTypeFilter?': "'all' | 'externalCollaborator' | 'none'",
        '_?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/search/user',
    sValidator(
      'query',
      type({
        cql: 'string',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sitePermissionTypeFilter?': "'all' | 'externalCollaborator' | 'none'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/settings/lookandfeel',
    sValidator('query', type({ 'spaceKey?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/settings/lookandfeel',
    sValidator('json', LookAndFeelSelectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/settings/lookandfeel/custom',
    sValidator('query', type({ 'spaceKey?': 'string' })),
    sValidator('json', LookAndFeelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/settings/lookandfeel/custom',
    sValidator('query', type({ 'spaceKey?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/wiki/rest/api/settings/systemInfo', (c) => { throw new Error('Not implemented') })
  .get(
    '/wiki/rest/api/settings/theme',
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/wiki/rest/api/settings/theme/selected', (c) => { throw new Error('Not implemented') })
  .get(
    '/wiki/rest/api/settings/theme/:themeKey',
    sValidator('param', type({ themeKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/wiki/rest/api/space', sValidator('json', SpaceCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/wiki/rest/api/space/_private', sValidator('json', SpaceCreateSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/wiki/rest/api/space/:spaceKey',
    sValidator('param', type({ spaceKey: 'string' })),
    sValidator('json', SpaceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/space/:spaceKey',
    sValidator('param', type({ spaceKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/space/:spaceKey/permission',
    sValidator('param', type({ spaceKey: 'string' })),
    sValidator('json', SpacePermissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/space/:spaceKey/permission/custom-content',
    sValidator('param', type({ spaceKey: 'string' })),
    sValidator('json', SpacePermissionCustomContentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/space/:spaceKey/permission/:id',
    sValidator(
      'param',
      type({
        spaceKey: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/settings',
    sValidator('param', type({ spaceKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/space/:spaceKey/settings',
    sValidator('param', type({ spaceKey: 'string' })),
    sValidator('json', SpaceSettingsUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/state',
    sValidator('param', type({ spaceKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/state/settings',
    sValidator('param', type({ spaceKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/state/content',
    sValidator('param', type({ spaceKey: 'string' })),
    sValidator(
      'query',
      type({
        'state-id': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
          ),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/theme',
    sValidator('param', type({ spaceKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/space/:spaceKey/theme',
    sValidator('param', type({ spaceKey: 'string' })),
    sValidator('json', ThemeUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/space/:spaceKey/theme',
    sValidator('param', type({ spaceKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/watch',
    sValidator('param', type({ spaceKey: 'string' })),
    sValidator('query', type({ 'start?': 'string', 'limit?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/label',
    sValidator('param', type({ spaceKey: 'string' })),
    sValidator(
      'query',
      type({
        'prefix?': "'global' | 'my' | 'team'",
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/space/:spaceKey/label',
    sValidator('param', type({ spaceKey: 'string' })),
    sValidator('json', type(LabelCreateSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/space/:spaceKey/label',
    sValidator('param', type({ spaceKey: 'string' })),
    sValidator('query', type({ name: 'string', 'prefix?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/wiki/rest/api/template', sValidator('json', ContentTemplateUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post('/wiki/rest/api/template', sValidator('json', ContentTemplateCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/wiki/rest/api/template/blueprint',
    sValidator(
      'query',
      type({
        'spaceKey?': 'string',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'body' | 'body.storage'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/template/page',
    sValidator(
      'query',
      type({
        'spaceKey?': 'string',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'body' | 'body.storage'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/template/:contentTemplateId',
    sValidator('param', type({ contentTemplateId: 'string' })),
    sValidator(
      'query',
      type({
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'body' | 'body.storage'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/template/:contentTemplateId',
    sValidator('param', type({ contentTemplateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user',
    sValidator(
      'query',
      type({
        accountId: 'string',
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'operations' | 'personalSpace' | 'isExternalCollaborator'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/anonymous',
    sValidator(
      'query',
      type({
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'operations'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/current',
    sValidator(
      'query',
      type({
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'operations' | 'personalSpace' | 'isExternalCollaborator'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/memberof',
    sValidator(
      'query',
      type({
        accountId: 'string',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/bulk',
    sValidator(
      'query',
      type({
        accountId: 'string',
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'operations' | 'personalSpace' | 'isExternalCollaborator'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/watch/content/:contentId',
    sValidator('param', type({ contentId: 'string' })),
    sValidator('query', type({ 'key?': 'string', 'username?': 'string', 'accountId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/user/watch/content/:contentId',
    sValidator('param', type({ contentId: 'string' })),
    sValidator('query', type({ 'key?': 'string', 'username?': 'string', 'accountId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/user/watch/content/:contentId',
    sValidator('param', type({ contentId: 'string' })),
    sValidator('query', type({ 'key?': 'string', 'username?': 'string', 'accountId?': 'string' })),
    sValidator('header', type({ 'x-atlassian-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/watch/label/:labelName',
    sValidator('param', type({ labelName: 'string' })),
    sValidator('query', type({ 'key?': 'string', 'username?': 'string', 'accountId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/user/watch/label/:labelName',
    sValidator('param', type({ labelName: 'string' })),
    sValidator('query', type({ 'key?': 'string', 'username?': 'string', 'accountId?': 'string' })),
    sValidator('header', type({ 'x-atlassian-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/user/watch/label/:labelName',
    sValidator('param', type({ labelName: 'string' })),
    sValidator('query', type({ 'key?': 'string', 'username?': 'string', 'accountId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/watch/space/:spaceKey',
    sValidator('param', type({ spaceKey: 'string' })),
    sValidator('query', type({ 'key?': 'string', 'username?': 'string', 'accountId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/user/watch/space/:spaceKey',
    sValidator('param', type({ spaceKey: 'string' })),
    sValidator('query', type({ 'key?': 'string', 'username?': 'string', 'accountId?': 'string' })),
    sValidator('header', type({ 'x-atlassian-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/user/watch/space/:spaceKey',
    sValidator('param', type({ spaceKey: 'string' })),
    sValidator('query', type({ 'key?': 'string', 'username?': 'string', 'accountId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/wiki/rest/api/user/email', sValidator('query', type({ accountId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/wiki/rest/api/user/email/bulk',
    sValidator(
      'query',
      type({
        accountId: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
      type({
        moduleKey: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/analytics/content/:contentId/views',
    sValidator('param', type({ contentId: 'string' })),
    sValidator('query', type({ 'fromDate?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/analytics/content/:contentId/viewers',
    sValidator('param', type({ contentId: 'string' })),
    sValidator('query', type({ 'fromDate?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/:userId/property',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 25',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/:userId/property/:key',
    sValidator('param', type({ userId: 'string', key: type('string').and(/^[-_a-zA-Z0-9]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/user/:userId/property/:key',
    sValidator('param', type({ userId: 'string', key: type('string').and(/^[-_a-zA-Z0-9]+$/) })),
    sValidator('json', UserPropertyUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/user/:userId/property/:key',
    sValidator('param', type({ userId: 'string', key: type('string').and(/^[-_a-zA-Z0-9]+$/) })),
    sValidator('json', UserPropertyCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/user/:userId/property/:key',
    sValidator('param', type({ userId: 'string', key: type('string').and(/^[-_a-zA-Z0-9]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
