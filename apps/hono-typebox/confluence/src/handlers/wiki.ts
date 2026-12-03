import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(Type.String()),
        endDate: Type.Optional(Type.String()),
        searchString: Type.Optional(Type.String()),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/wiki/rest/api/audit', tbValidator('json', AuditRecordCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/wiki/rest/api/audit/export',
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(Type.String()),
        endDate: Type.Optional(Type.String()),
        searchString: Type.Optional(Type.String()),
        format: Type.Optional(
          Type.Union([Type.Literal('csv'), Type.Literal('zip')], { default: 'csv' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/wiki/rest/api/audit/retention', (c) => { throw new Error('Not implemented') })
  .put('/wiki/rest/api/audit/retention', tbValidator('json', RetentionPeriodSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/wiki/rest/api/audit/since',
    tbValidator(
      'query',
      Type.Object({
        number: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '3' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        units: Type.Optional(
          Type.Union(
            [
              Type.Literal('NANOS'),
              Type.Literal('MICROS'),
              Type.Literal('MILLIS'),
              Type.Literal('SECONDS'),
              Type.Literal('MINUTES'),
              Type.Literal('HOURS'),
              Type.Literal('HALF_DAYS'),
              Type.Literal('DAYS'),
              Type.Literal('WEEKS'),
              Type.Literal('MONTHS'),
              Type.Literal('YEARS'),
              Type.Literal('DECADES'),
              Type.Literal('CENTURIES'),
            ],
            { default: 'MONTHS' },
          ),
        ),
        searchString: Type.Optional(Type.String()),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/archive',
    tbValidator(
      'json',
      Type.Object({
        pages: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Integer({ description: 'The `id` of the page to be archived.' }),
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/blueprint/instance/:draftId',
    tbValidator('param', Type.Object({ draftId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.String({ default: 'draft' })),
        expand: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator('json', ContentBlueprintDraftSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/blueprint/instance/:draftId',
    tbValidator('param', Type.Object({ draftId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.String({ default: 'draft' })),
        expand: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator('json', ContentBlueprintDraftSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/search',
    tbValidator(
      'query',
      Type.Object({
        cql: Type.String(),
        cqlcontext: Type.Optional(Type.String()),
        expand: Type.Optional(Type.Array(Type.String())),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/pageTree',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:pageId/move/:position/:targetId',
    tbValidator(
      'param',
      Type.Object({
        pageId: Type.String(),
        position: Type.Union([
          Type.Literal('before'),
          Type.Literal('after'),
          Type.Literal('append'),
        ]),
        targetId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/child/attachment',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union([Type.Literal('current'), Type.Literal('draft')], { default: 'current' }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        file: Type.String({
          description:
            'The relative location and name of the attachment to be added to\nthe content.',
        }),
        comment: Type.Optional(
          Type.String({
            description:
              "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
          }),
        ),
        minorEdit: Type.String({
          description:
            "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/child/attachment',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union([Type.Literal('current'), Type.Literal('draft')], { default: 'current' }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        file: Type.String({
          description:
            'The relative location and name of the attachment to be added to\nthe content.',
        }),
        comment: Type.Optional(
          Type.String({
            description:
              "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
          }),
        ),
        minorEdit: Type.String({
          description:
            "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/child/attachment/:attachmentId',
    tbValidator('param', Type.Object({ id: Type.String(), attachmentId: Type.String() })),
    tbValidator('json', AttachmentPropertiesUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/child/attachment/:attachmentId/data',
    tbValidator('param', Type.Object({ id: Type.String(), attachmentId: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        file: Type.String({
          description:
            'The relative location and name of the attachment to be added to\nthe content.',
        }),
        comment: Type.Optional(
          Type.String({
            description:
              "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
          }),
        ),
        minorEdit: Type.String({
          description:
            "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/child/attachment/:attachmentId/download',
    tbValidator('param', Type.Object({ id: Type.String(), attachmentId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        version: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/descendant',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('attachment'), Type.Literal('comment'), Type.Literal('page')]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/descendant/:type',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        type: Type.Union([
          Type.Literal('page'),
          Type.Literal('comment'),
          Type.Literal('attachment'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        depth: Type.Optional(
          Type.Union(
            [
              Type.Literal('all'),
              Type.Literal('root'),
              Type.Literal('<any positive integer argument in the range of 1 and 100>'),
            ],
            { default: 'all' },
          ),
        ),
        expand: Type.Optional(Type.Array(Type.String())),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/history/:version/macro/id/:macroId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        macroId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/history/:version/macro/id/:macroId/convert/:to',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        macroId: Type.String(),
        to: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(Type.Array(Type.String())),
        spaceKeyContext: Type.Optional(Type.String()),
        embeddedContentRender: Type.Optional(
          Type.Union([Type.Literal('current'), Type.Literal('version-at-save')], {
            default: 'current',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/history/:version/macro/id/:macroId/convert/async/:to',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        macroId: Type.String(),
        to: Type.Union([
          Type.Literal('export_view'),
          Type.Literal('view'),
          Type.Literal('styled_view'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(Type.Array(Type.String())),
        allowCache: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        spaceKeyContext: Type.Optional(Type.String()),
        embeddedContentRender: Type.Optional(
          Type.Union([Type.Literal('current'), Type.Literal('version-at-save')], {
            default: 'current',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/label',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', Type.Union([LabelCreateArraySchema, LabelCreateSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/label',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/label/:label',
    tbValidator('param', Type.Object({ id: Type.String(), label: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/notification/child-created',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/notification/created',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/pagehierarchy/copy',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', CopyPageHierarchyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/copy',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.Array(Type.String())) })),
    tbValidator('json', CopyPageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/permission/check',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ContentPermissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('restrictions.user'),
              Type.Literal('read.restrictions.user'),
              Type.Literal('update.restrictions.user'),
              Type.Literal('restrictions.group'),
              Type.Literal('read.restrictions.group'),
              Type.Literal('update.restrictions.group'),
              Type.Literal('content'),
            ]),
          ),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/restriction',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('restrictions.user'),
              Type.Literal('read.restrictions.user'),
              Type.Literal('update.restrictions.user'),
              Type.Literal('restrictions.group'),
              Type.Literal('read.restrictions.group'),
              Type.Literal('update.restrictions.group'),
              Type.Literal('content'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', ContentRestrictionAddOrUpdateArraySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/restriction',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('restrictions.user'),
              Type.Literal('read.restrictions.user'),
              Type.Literal('update.restrictions.user'),
              Type.Literal('restrictions.group'),
              Type.Literal('read.restrictions.group'),
              Type.Literal('update.restrictions.group'),
              Type.Literal('content'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', ContentRestrictionAddOrUpdateArraySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/restriction',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('restrictions.user'),
              Type.Literal('read.restrictions.user'),
              Type.Literal('update.restrictions.user'),
              Type.Literal('restrictions.group'),
              Type.Literal('read.restrictions.group'),
              Type.Literal('update.restrictions.group'),
              Type.Literal('content'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction/byOperation',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('restrictions.user'),
              Type.Literal('restrictions.group'),
              Type.Literal('content'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        operationKey: Type.Union([Type.Literal('read'), Type.Literal('update')]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('restrictions.user'),
              Type.Literal('restrictions.group'),
              Type.Literal('content'),
            ]),
          ),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/byGroupId/:groupId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        operationKey: Type.Union([Type.Literal('read'), Type.Literal('update')]),
        groupId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/byGroupId/:groupId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        operationKey: Type.Union([Type.Literal('read'), Type.Literal('update')]),
        groupId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/byGroupId/:groupId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        operationKey: Type.Union([Type.Literal('read'), Type.Literal('update')]),
        groupId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/user',
    tbValidator('param', Type.Object({ id: Type.String(), operationKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        key: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
        accountId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/user',
    tbValidator('param', Type.Object({ id: Type.String(), operationKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        key: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
        accountId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/restriction/byOperation/:operationKey/user',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        operationKey: Type.Union([Type.Literal('read'), Type.Literal('update')]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        key: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
        accountId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/state',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union([Type.Literal('current'), Type.Literal('draft'), Type.Literal('archived')], {
            default: 'current',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/content/:id/state',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ status: Type.Union([Type.Literal('current'), Type.Literal('draft')]) }),
    ),
    tbValidator('json', ContentStateRestInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/state',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.Union([Type.Literal('current'), Type.Literal('draft')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/content/:id/state/available',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/content/:id/version',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.Array(Type.String())) })),
    tbValidator('json', VersionRestoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/content/:id/version/:versionNumber',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        versionNumber: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/wiki/rest/api/content-states', (c) => { throw new Error('Not implemented') })
  .post(
    '/wiki/rest/api/contentbody/convert/async/:to',
    tbValidator('param', Type.Object({ to: Type.Literal('export_view') })),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(Type.Array(Type.String())),
        spaceKeyContext: Type.Optional(Type.String()),
        contentIdContext: Type.Optional(Type.String()),
        allowCache: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        embeddedContentRender: Type.Optional(
          Type.Union([Type.Literal('current'), Type.Literal('version-at-save')], {
            default: 'current',
          }),
        ),
      }),
    ),
    tbValidator('json', ContentBodyCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/contentbody/convert/async/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/contentbody/convert/async/bulk/tasks',
    tbValidator('query', Type.Object({ ids: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/contentbody/convert/async/bulk/tasks',
    tbValidator('json', BulkContentBodyConversionInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/label',
    tbValidator(
      'query',
      Type.Object({
        name: Type.String(),
        type: Type.Optional(
          Type.Union([
            Type.Literal('page'),
            Type.Literal('blogpost'),
            Type.Literal('attachment'),
            Type.Literal('page_template'),
          ]),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/group',
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        accessType: Type.Optional(
          Type.Union([Type.Literal('user'), Type.Literal('admin'), Type.Literal('site-admin')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/wiki/rest/api/group', tbValidator('json', GroupNameSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/wiki/rest/api/group/by-id',
    tbValidator('query', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/group/by-id',
    tbValidator('query', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/group/picker',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        shouldReturnTotalSize: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/group/:groupId/membersByGroupId',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        shouldReturnTotalSize: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        expand: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('operations'),
              Type.Literal('personalSpace'),
              Type.Literal('isExternalCollaborator'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/group/userByGroupId',
    tbValidator('query', Type.Object({ groupId: Type.String() })),
    tbValidator('json', AccountIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/group/userByGroupId',
    tbValidator(
      'query',
      Type.Object({
        groupId: Type.String(),
        accountId: Type.String(),
        key: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/longtask',
    tbValidator(
      'query',
      Type.Object({
        key: Type.Optional(Type.String()),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/longtask/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType',
    tbValidator(
      'param',
      Type.Object({
        relationName: Type.String(),
        sourceType: Type.Union([
          Type.Literal('user'),
          Type.Literal('content'),
          Type.Literal('space'),
        ]),
        sourceKey: Type.String(),
        targetType: Type.Union([
          Type.Literal('user'),
          Type.Literal('content'),
          Type.Literal('space'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        sourceStatus: Type.Optional(Type.String()),
        targetStatus: Type.Optional(Type.String()),
        sourceVersion: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        targetVersion: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expand: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('relationData'),
              Type.Literal('source'),
              Type.Literal('target'),
            ]),
          ),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType/:targetKey',
    tbValidator(
      'param',
      Type.Object({
        relationName: Type.String(),
        sourceType: Type.Union([
          Type.Literal('user'),
          Type.Literal('content'),
          Type.Literal('space'),
        ]),
        sourceKey: Type.String(),
        targetType: Type.Union([
          Type.Literal('user'),
          Type.Literal('content'),
          Type.Literal('space'),
        ]),
        targetKey: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        sourceStatus: Type.Optional(Type.String()),
        targetStatus: Type.Optional(Type.String()),
        sourceVersion: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        targetVersion: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expand: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('relationData'),
              Type.Literal('source'),
              Type.Literal('target'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType/:targetKey',
    tbValidator(
      'param',
      Type.Object({
        relationName: Type.String(),
        sourceType: Type.Union([
          Type.Literal('user'),
          Type.Literal('content'),
          Type.Literal('space'),
        ]),
        sourceKey: Type.String(),
        targetType: Type.Union([
          Type.Literal('user'),
          Type.Literal('content'),
          Type.Literal('space'),
        ]),
        targetKey: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        sourceStatus: Type.Optional(Type.String()),
        targetStatus: Type.Optional(Type.String()),
        sourceVersion: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        targetVersion: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/relation/:relationName/from/:sourceType/:sourceKey/to/:targetType/:targetKey',
    tbValidator(
      'param',
      Type.Object({
        relationName: Type.String(),
        sourceType: Type.Union([
          Type.Literal('user'),
          Type.Literal('content'),
          Type.Literal('space'),
        ]),
        sourceKey: Type.String(),
        targetType: Type.Union([
          Type.Literal('user'),
          Type.Literal('content'),
          Type.Literal('space'),
        ]),
        targetKey: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        sourceStatus: Type.Optional(Type.String()),
        targetStatus: Type.Optional(Type.String()),
        sourceVersion: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        targetVersion: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/relation/:relationName/to/:targetType/:targetKey/from/:sourceType',
    tbValidator(
      'param',
      Type.Object({
        relationName: Type.String(),
        sourceType: Type.Union([
          Type.Literal('user'),
          Type.Literal('content'),
          Type.Literal('space'),
        ]),
        targetType: Type.Union([
          Type.Literal('user'),
          Type.Literal('content'),
          Type.Literal('space'),
        ]),
        targetKey: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        sourceStatus: Type.Optional(Type.String()),
        targetStatus: Type.Optional(Type.String()),
        sourceVersion: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        targetVersion: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expand: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('relationData'),
              Type.Literal('source'),
              Type.Literal('target'),
            ]),
          ),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/search',
    tbValidator(
      'query',
      Type.Object({
        cql: Type.String(),
        cqlcontext: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String()),
        next: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        prev: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        includeArchivedSpaces: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        excludeCurrentSpaces: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        excerpt: Type.Optional(
          Type.Union(
            [
              Type.Literal('highlight'),
              Type.Literal('indexed'),
              Type.Literal('none'),
              Type.Literal('highlight_unescaped'),
              Type.Literal('indexed_unescaped'),
            ],
            { default: 'highlight' },
          ),
        ),
        sitePermissionTypeFilter: Type.Optional(
          Type.Union(
            [Type.Literal('all'), Type.Literal('externalCollaborator'), Type.Literal('none')],
            { default: 'none' },
          ),
        ),
        _: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expand: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/search/user',
    tbValidator(
      'query',
      Type.Object({
        cql: Type.String(),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expand: Type.Optional(Type.Array(Type.String())),
        sitePermissionTypeFilter: Type.Optional(
          Type.Union(
            [Type.Literal('all'), Type.Literal('externalCollaborator'), Type.Literal('none')],
            { default: 'none' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/settings/lookandfeel',
    tbValidator('query', Type.Object({ spaceKey: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/settings/lookandfeel',
    tbValidator('json', LookAndFeelSelectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/settings/lookandfeel/custom',
    tbValidator('query', Type.Object({ spaceKey: Type.Optional(Type.String()) })),
    tbValidator('json', LookAndFeelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/settings/lookandfeel/custom',
    tbValidator('query', Type.Object({ spaceKey: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/wiki/rest/api/settings/systemInfo', (c) => { throw new Error('Not implemented') })
  .get(
    '/wiki/rest/api/settings/theme',
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/wiki/rest/api/settings/theme/selected', (c) => { throw new Error('Not implemented') })
  .get(
    '/wiki/rest/api/settings/theme/:themeKey',
    tbValidator('param', Type.Object({ themeKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/wiki/rest/api/space', tbValidator('json', SpaceCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/wiki/rest/api/space/_private', tbValidator('json', SpaceCreateSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/wiki/rest/api/space/:spaceKey',
    tbValidator('param', Type.Object({ spaceKey: Type.String() })),
    tbValidator('json', SpaceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/space/:spaceKey',
    tbValidator('param', Type.Object({ spaceKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/space/:spaceKey/permission',
    tbValidator('param', Type.Object({ spaceKey: Type.String() })),
    tbValidator('json', SpacePermissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/space/:spaceKey/permission/custom-content',
    tbValidator('param', Type.Object({ spaceKey: Type.String() })),
    tbValidator('json', SpacePermissionCustomContentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/space/:spaceKey/permission/:id',
    tbValidator(
      'param',
      Type.Object({
        spaceKey: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/settings',
    tbValidator('param', Type.Object({ spaceKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/space/:spaceKey/settings',
    tbValidator('param', Type.Object({ spaceKey: Type.String() })),
    tbValidator('json', SpaceSettingsUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/state',
    tbValidator('param', Type.Object({ spaceKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/state/settings',
    tbValidator('param', Type.Object({ spaceKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/state/content',
    tbValidator('param', Type.Object({ spaceKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'state-id': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        expand: Type.Optional(Type.Array(Type.String())),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/theme',
    tbValidator('param', Type.Object({ spaceKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/space/:spaceKey/theme',
    tbValidator('param', Type.Object({ spaceKey: Type.String() })),
    tbValidator('json', ThemeUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/space/:spaceKey/theme',
    tbValidator('param', Type.Object({ spaceKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/watch',
    tbValidator('param', Type.Object({ spaceKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ start: Type.Optional(Type.String()), limit: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/space/:spaceKey/label',
    tbValidator('param', Type.Object({ spaceKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        prefix: Type.Optional(
          Type.Union([Type.Literal('global'), Type.Literal('my'), Type.Literal('team')]),
        ),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/space/:spaceKey/label',
    tbValidator('param', Type.Object({ spaceKey: Type.String() })),
    tbValidator('json', Type.Array(LabelCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/space/:spaceKey/label',
    tbValidator('param', Type.Object({ spaceKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ name: Type.String(), prefix: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/wiki/rest/api/template', tbValidator('json', ContentTemplateUpdateSchema), (c) => { throw new Error('Not implemented') })
  .post('/wiki/rest/api/template', tbValidator('json', ContentTemplateCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/wiki/rest/api/template/blueprint',
    tbValidator(
      'query',
      Type.Object({
        spaceKey: Type.Optional(Type.String()),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expand: Type.Optional(
          Type.Array(Type.Union([Type.Literal('body'), Type.Literal('body.storage')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/template/page',
    tbValidator(
      'query',
      Type.Object({
        spaceKey: Type.Optional(Type.String()),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expand: Type.Optional(
          Type.Array(Type.Union([Type.Literal('body'), Type.Literal('body.storage')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/template/:contentTemplateId',
    tbValidator('param', Type.Object({ contentTemplateId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.Array(Type.Union([Type.Literal('body'), Type.Literal('body.storage')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/template/:contentTemplateId',
    tbValidator('param', Type.Object({ contentTemplateId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user',
    tbValidator(
      'query',
      Type.Object({
        accountId: Type.String(),
        expand: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('operations'),
              Type.Literal('personalSpace'),
              Type.Literal('isExternalCollaborator'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/anonymous',
    tbValidator(
      'query',
      Type.Object({ expand: Type.Optional(Type.Array(Type.Literal('operations'))) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/current',
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('operations'),
              Type.Literal('personalSpace'),
              Type.Literal('isExternalCollaborator'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/memberof',
    tbValidator(
      'query',
      Type.Object({
        accountId: Type.String(),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/bulk',
    tbValidator(
      'query',
      Type.Object({
        accountId: Type.String(),
        expand: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('operations'),
              Type.Literal('personalSpace'),
              Type.Literal('isExternalCollaborator'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/watch/content/:contentId',
    tbValidator('param', Type.Object({ contentId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        key: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
        accountId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/user/watch/content/:contentId',
    tbValidator('param', Type.Object({ contentId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        key: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
        accountId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/user/watch/content/:contentId',
    tbValidator('param', Type.Object({ contentId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        key: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
        accountId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-atlassian-token': Type.Optional(Type.String({ default: 'no-check' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/watch/label/:labelName',
    tbValidator('param', Type.Object({ labelName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        key: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
        accountId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/user/watch/label/:labelName',
    tbValidator('param', Type.Object({ labelName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        key: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
        accountId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-atlassian-token': Type.Optional(Type.String({ default: 'no-check' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/user/watch/label/:labelName',
    tbValidator('param', Type.Object({ labelName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        key: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
        accountId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/watch/space/:spaceKey',
    tbValidator('param', Type.Object({ spaceKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        key: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
        accountId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/user/watch/space/:spaceKey',
    tbValidator('param', Type.Object({ spaceKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        key: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
        accountId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-atlassian-token': Type.Optional(Type.String({ default: 'no-check' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/user/watch/space/:spaceKey',
    tbValidator('param', Type.Object({ spaceKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        key: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
        accountId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/email',
    tbValidator('query', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/email/bulk',
    tbValidator('query', Type.Object({ accountId: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/wiki/rest/atlassian-connect/1/app/module/dynamic', (c) => { throw new Error('Not implemented') })
  .post('/wiki/rest/atlassian-connect/1/app/module/dynamic', (c) => { throw new Error('Not implemented') })
  .delete(
    '/wiki/rest/atlassian-connect/1/app/module/dynamic',
    tbValidator('query', Type.Object({ moduleKey: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/analytics/content/:contentId/views',
    tbValidator('param', Type.Object({ contentId: Type.String() })),
    tbValidator('query', Type.Object({ fromDate: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/analytics/content/:contentId/viewers',
    tbValidator('param', Type.Object({ contentId: Type.String() })),
    tbValidator('query', Type.Object({ fromDate: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/:userId/property',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 25,
              () => 'must be <= 25',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wiki/rest/api/user/:userId/property/:key',
    tbValidator(
      'param',
      Type.Object({ userId: Type.String(), key: Type.String({ pattern: '^[-_a-zA-Z0-9]+$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wiki/rest/api/user/:userId/property/:key',
    tbValidator(
      'param',
      Type.Object({ userId: Type.String(), key: Type.String({ pattern: '^[-_a-zA-Z0-9]+$' }) }),
    ),
    tbValidator('json', UserPropertyUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wiki/rest/api/user/:userId/property/:key',
    tbValidator(
      'param',
      Type.Object({ userId: Type.String(), key: Type.String({ pattern: '^[-_a-zA-Z0-9]+$' }) }),
    ),
    tbValidator('json', UserPropertyCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wiki/rest/api/user/:userId/property/:key',
    tbValidator(
      'param',
      Type.Object({ userId: Type.String(), key: Type.String({ pattern: '^[-_a-zA-Z0-9]+$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
