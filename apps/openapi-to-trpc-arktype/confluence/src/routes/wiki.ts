import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountIdEmailRecordArraySchema,
  AccountIdEmailRecordSchema,
  AsyncContentBodyArraySchema,
  AsyncContentBodySchema,
  AsyncIdArraySchema,
  AsyncIdSchema,
  AuditRecordArraySchema,
  AuditRecordCreateSchema,
  AuditRecordSchema,
  AvailableContentStatesSchema,
  BlueprintTemplateArraySchema,
  BulkContentBodyConversionInputSchema,
  BulkUserLookupArraySchema,
  ContainerSchema,
  ContentArraySchema,
  ContentBodyCreateSchema,
  ContentBodySchema,
  ContentChildrenSchema,
  ContentIdSchema,
  ContentLookAndFeelSchema,
  ContentRestrictionAddOrUpdateArraySchema,
  ContentRestrictionArraySchema,
  ContentRestrictionSchema,
  ContentSchema,
  ContentStateResponseSchema,
  ContentStateSchema,
  ContentStateSettingsSchema,
  ContentTemplateArraySchema,
  ContentTemplateCreateSchema,
  ContentTemplateSchema,
  ContentTemplateUpdateSchema,
  CopyPageHierarchyTitleOptionsSchema,
  CopyPageRequestDestinationSchema,
  GenericLinksSchema,
  GroupArrayWithLinksSchema,
  GroupNameSchema,
  GroupSchema,
  HeaderLookAndFeelSchema,
  HorizontalHeaderLookAndFeelSchema,
  LabelArraySchema,
  LabelCreateArraySchema,
  LabelCreateSchema,
  LabelDetailsSchema,
  LongTaskSchema,
  LongTaskStatusArraySchema,
  LongTaskStatusWithLinksSchema,
  LookAndFeelSelectionSchema,
  LookAndFeelSettingsSchema,
  LookAndFeelWithLinksSchema,
  MacroInstanceSchema,
  MenusLookAndFeelSchema,
  PermissionCheckResponseSchema,
  PermissionSubjectSchema,
  PermissionSubjectWithGroupIdSchema,
  RelationArraySchema,
  RelationSchema,
  RetentionPeriodSchema,
  SearchPageResponseSearchResultSchema,
  SpaceCreateSchema,
  SpaceDescriptionCreateSchema,
  SpacePermissionV2Schema,
  SpaceSchema,
  SpaceSettingsSchema,
  SpaceWatchArraySchema,
  SystemInfoEntitySchema,
  ThemeArraySchema,
  ThemeSchema,
  UserAnonymousSchema,
  UserArraySchema,
  UserPropertyKeyArraySchema,
  UserPropertySchema,
  UserSchema,
  UserWatchSchema,
  VersionSchema,
  WatchArraySchema,
} from '../components'

const t = initTRPC.create()

export const wikiRouter = t.router({
  getWikiRestApiAudit: t.procedure
    .input(
      type({
        'startDate?': 'string',
        'endDate?': 'string',
        'searchString?': 'string',
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .output(AuditRecordArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiAudit: t.procedure
    .input(AuditRecordCreateSchema)
    .output(AuditRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiAuditExport: t.procedure
    .input(
      type({
        'startDate?': 'string',
        'endDate?': 'string',
        'searchString?': 'string',
        'format?': "'csv' | 'zip'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiAuditRetention: t.procedure.output(RetentionPeriodSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putWikiRestApiAuditRetention: t.procedure
    .input(RetentionPeriodSchema)
    .output(RetentionPeriodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiAuditSince: t.procedure
    .input(
      type({
        'number?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'units?':
          "'NANOS' | 'MICROS' | 'MILLIS' | 'SECONDS' | 'MINUTES' | 'HOURS' | 'HALF_DAYS' | 'DAYS' | 'WEEKS' | 'MONTHS' | 'YEARS' | 'DECADES' | 'CENTURIES'",
        'searchString?': 'string',
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .output(AuditRecordArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentArchive: t.procedure
    .input(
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
    )
    .output(LongTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentBlueprintInstanceDraftId: t.procedure
    .input(
      type({
        draftId: 'string',
        'status?': 'string',
        'expand?': 'string[]',
        version: type({
          number: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The version number. Set this to `1`.',
          ),
          '+': 'delete',
        }).describe('The version for the new content.'),
        title: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            "The title of the content. If you don't want to change the title,\nset this to the current title of the draft.",
          ),
        type: type("'page'").describe('The type of content. Set this to `page`.'),
        'space?': type({
          key: type('string').describe('The key of the space'),
          '+': 'delete',
        }).describe('The space for the content.'),
        'ancestors?': type(
          type(type({ id: type('string').describe('The content ID of the ancestor.') })).array(),
        )
          .or('null')
          .describe(
            'The new ancestor (i.e. parent page) for the content. If you have\nspecified an ancestor, you must also specify a `space` property\nin the request body for the space that the ancestor is in.\n\nNote, if you specify more than one ancestor, the last ID in the array\nwill be selected as the parent page for the content.',
          ),
      }),
    )
    .output(ContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentBlueprintInstanceDraftId: t.procedure
    .input(
      type({
        draftId: 'string',
        'status?': 'string',
        'expand?': 'string[]',
        version: type({
          number: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The version number. Set this to `1`.',
          ),
          '+': 'delete',
        }).describe('The version for the new content.'),
        title: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            "The title of the content. If you don't want to change the title,\nset this to the current title of the draft.",
          ),
        type: type("'page'").describe('The type of content. Set this to `page`.'),
        'space?': type({
          key: type('string').describe('The key of the space'),
          '+': 'delete',
        }).describe('The space for the content.'),
        'ancestors?': type(
          type(type({ id: type('string').describe('The content ID of the ancestor.') })).array(),
        )
          .or('null')
          .describe(
            'The new ancestor (i.e. parent page) for the content. If you have\nspecified an ancestor, you must also specify a `space` property\nin the request body for the space that the ancestor is in.\n\nNote, if you specify more than one ancestor, the last ID in the array\nwill be selected as the parent page for the content.',
          ),
      }),
    )
    .output(ContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentSearch: t.procedure
    .input(
      type({
        cql: 'string',
        'cqlcontext?': 'string',
        'expand?': 'string[]',
        'cursor?': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .output(ContentArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdPageTree: t.procedure
    .input(type({ id: 'string' }))
    .output(LongTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentPageIdMovePositionTargetId: t.procedure
    .input(
      type({ pageId: 'string', position: "'before' | 'after' | 'append'", targetId: 'string' }),
    )
    .output(type({ 'pageId?': ContentIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentIdChildAttachment: t.procedure
    .input(type({ id: 'string', 'status?': "'current' | 'draft'" }))
    .output(ContentArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdChildAttachment: t.procedure
    .input(type({ id: 'string', 'status?': "'current' | 'draft'" }))
    .output(ContentArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentIdChildAttachmentAttachmentId: t.procedure
    .input(
      type({
        id: 'string',
        attachmentId: 'string',
        type: type('string').describe('Set this to "attachment"'),
        'status?': 'string',
        'title?': 'string',
        'container?': ContainerSchema,
        'metadata?': type({ 'mediaType?': 'string' }),
        'extensions?': type({}),
        version: VersionSchema,
      }),
    )
    .output(ContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdChildAttachmentAttachmentIdData: t.procedure
    .input(type({ id: 'string', attachmentId: 'string' }))
    .output(ContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdChildAttachmentAttachmentIdDownload: t.procedure
    .input(
      type({
        id: 'string',
        attachmentId: 'string',
        'version?': 'number.integer',
        'status?': 'string[]',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdDescendant: t.procedure
    .input(type({ id: 'string', 'expand?': type("'attachment' | 'comment' | 'page'").array() }))
    .output(ContentChildrenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdDescendantType: t.procedure
    .input(
      type({
        id: 'string',
        type: "'page' | 'comment' | 'attachment'",
        'depth?': "'all' | 'root' | '<any positive integer argument in the range of 1 and 100>'",
        'expand?': 'string[]',
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .output(ContentArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdHistoryVersionMacroIdMacroId: t.procedure
    .input(
      type({
        id: 'string',
        version: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        macroId: 'string',
      }),
    )
    .output(MacroInstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertTo: t.procedure
    .input(
      type({
        id: 'string',
        version: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        macroId: 'string',
        to: 'string',
        'expand?': 'string[]',
        'spaceKeyContext?': 'string',
        'embeddedContentRender?': "'current' | 'version-at-save'",
      }),
    )
    .output(ContentBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdHistoryVersionMacroIdMacroIdConvertAsyncTo: t.procedure
    .input(
      type({
        id: 'string',
        version: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        macroId: 'string',
        to: "'export_view' | 'view' | 'styled_view'",
        'expand?': 'string[]',
        'allowCache?': 'boolean',
        'spaceKeyContext?': 'string',
        'embeddedContentRender?': "'current' | 'version-at-save'",
      }),
    )
    .output(AsyncIdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdLabel: t.procedure
    .input(type({ id: 'string', body: type(LabelCreateArraySchema).or(LabelCreateSchema) }))
    .output(LabelArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdLabel: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdLabelLabel: t.procedure
    .input(type({ id: 'string', label: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdNotificationChildCreated: t.procedure
    .input(
      type({
        id: 'string',
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .output(WatchArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdNotificationCreated: t.procedure
    .input(
      type({
        id: 'string',
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .output(SpaceWatchArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdPagehierarchyCopy: t.procedure
    .input(
      type({
        id: 'string',
        'copyAttachments?': type('boolean').describe(
          'If set to `true`, attachments are copied to the destination page.',
        ),
        'copyPermissions?': type('boolean').describe(
          'If set to `true`, page permissions are copied to the destination page.',
        ),
        'copyProperties?': type('boolean').describe(
          'If set to `true`, content properties are copied to the destination page.',
        ),
        'copyLabels?': type('boolean').describe(
          'If set to `true`, labels are copied to the destination page.',
        ),
        'copyCustomContents?': type('boolean').describe(
          'If set to `true`, custom contents are copied to the destination page.',
        ),
        'copyDescendants?': type('boolean').describe(
          'If set to `true`, descendants are copied to the destination page.',
        ),
        destinationPageId: ContentIdSchema,
        'titleOptions?': CopyPageHierarchyTitleOptionsSchema,
      }),
    )
    .output(LongTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdCopy: t.procedure
    .input(
      type({
        id: 'string',
        'expand?': 'string[]',
        'copyAttachments?': type('boolean').describe(
          'If set to `true`, attachments are copied to the destination page.',
        ),
        'copyPermissions?': type('boolean').describe(
          'If set to `true`, page permissions are copied to the destination page.',
        ),
        'copyProperties?': type('boolean').describe(
          'If set to `true`, content properties are copied to the destination page.',
        ),
        'copyLabels?': type('boolean').describe(
          'If set to `true`, labels are copied to the destination page.',
        ),
        'copyCustomContents?': type('boolean').describe(
          'If set to `true`, custom contents are copied to the destination page.',
        ),
        destination: CopyPageRequestDestinationSchema,
        'pageTitle?': type('string').describe(
          'If defined, this will replace the title of the destination page.',
        ),
        'body?': type({
          'storage?': ContentBodyCreateSchema,
          'editor2?': ContentBodyCreateSchema,
        }).describe('If defined, this will replace the body of the destination page.'),
      }),
    )
    .output(ContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdPermissionCheck: t.procedure
    .input(
      type({
        id: 'string',
        subject: PermissionSubjectWithGroupIdSchema,
        operation: type("'read' | 'update' | 'delete'").describe(
          'The content permission operation to check.',
        ),
      }),
    )
    .output(PermissionCheckResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdRestriction: t.procedure
    .input(
      type({
        id: 'string',
        'expand?': type(
          "'restrictions.user' | 'read.restrictions.user' | 'update.restrictions.user' | 'restrictions.group' | 'read.restrictions.group' | 'update.restrictions.group' | 'content'",
        ).array(),
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .output(ContentRestrictionArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentIdRestriction: t.procedure
    .input(
      type({
        id: 'string',
        'expand?': type(
          "'restrictions.user' | 'read.restrictions.user' | 'update.restrictions.user' | 'restrictions.group' | 'read.restrictions.group' | 'update.restrictions.group' | 'content'",
        ).array(),
        body: ContentRestrictionAddOrUpdateArraySchema,
      }),
    )
    .output(ContentRestrictionArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdRestriction: t.procedure
    .input(
      type({
        id: 'string',
        'expand?': type(
          "'restrictions.user' | 'read.restrictions.user' | 'update.restrictions.user' | 'restrictions.group' | 'read.restrictions.group' | 'update.restrictions.group' | 'content'",
        ).array(),
        body: ContentRestrictionAddOrUpdateArraySchema,
      }),
    )
    .output(ContentRestrictionArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdRestriction: t.procedure
    .input(
      type({
        id: 'string',
        'expand?': type(
          "'restrictions.user' | 'read.restrictions.user' | 'update.restrictions.user' | 'restrictions.group' | 'read.restrictions.group' | 'update.restrictions.group' | 'content'",
        ).array(),
      }),
    )
    .output(ContentRestrictionArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdRestrictionByOperation: t.procedure
    .input(
      type({
        id: 'string',
        'expand?': type("'restrictions.user' | 'restrictions.group' | 'content'").array(),
      }),
    )
    .output(
      type({
        '[string]': type({
          'operationType?': ContentRestrictionSchema,
          '_links?': GenericLinksSchema,
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdRestrictionByOperationOperationKey: t.procedure
    .input(
      type({
        id: 'string',
        operationKey: "'read' | 'update'",
        'expand?': type("'restrictions.user' | 'restrictions.group' | 'content'").array(),
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .output(ContentRestrictionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupId: t.procedure
    .input(type({ id: 'string', operationKey: "'read' | 'update'", groupId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupId: t.procedure
    .input(type({ id: 'string', operationKey: "'read' | 'update'", groupId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdRestrictionByOperationOperationKeyByGroupIdGroupId: t.procedure
    .input(type({ id: 'string', operationKey: "'read' | 'update'", groupId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdRestrictionByOperationOperationKeyUser: t.procedure
    .input(
      type({
        id: 'string',
        operationKey: 'string',
        'key?': 'string',
        'username?': 'string',
        'accountId?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentIdRestrictionByOperationOperationKeyUser: t.procedure
    .input(
      type({
        id: 'string',
        operationKey: 'string',
        'key?': 'string',
        'username?': 'string',
        'accountId?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdRestrictionByOperationOperationKeyUser: t.procedure
    .input(
      type({
        id: 'string',
        operationKey: "'read' | 'update'",
        'key?': 'string',
        'username?': 'string',
        'accountId?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdState: t.procedure
    .input(type({ id: 'string', 'status?': "'current' | 'draft' | 'archived'" }))
    .output(ContentStateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiContentIdState: t.procedure
    .input(
      type({
        id: 'string',
        status: "'current' | 'draft'",
        'name?': type('string').describe('Name of content state. Maximum 20 characters.'),
        'color?': type('string').describe(
          'Color of state. Must be in 6 digit hex form (#FFFFFF). The default colors offered in the UI are:\n #ff7452 (red),\n #2684ff (blue),\n #ffc400 (yellow),\n #57d9a3 (green), and\n #8777d9 (purple)',
        ),
      }),
    )
    .output(ContentStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdState: t.procedure
    .input(type({ id: 'string', 'status?': "'current' | 'draft'" }))
    .output(ContentStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentIdStateAvailable: t.procedure
    .input(type({ id: 'string' }))
    .output(AvailableContentStatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentIdVersion: t.procedure
    .input(
      type({
        id: 'string',
        'expand?': 'string[]',
        operationKey: type("'restore'").describe("Set to 'restore'."),
        params: type({
          versionNumber: type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The version number to be restored.'),
          message: type('string').describe('Description for the version.'),
          'restoreTitle?': type('boolean').describe(
            'If true, the content title will be the same as the title from the version restored. Defaults to `false`.',
          ),
        }),
      }),
    )
    .output(VersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiContentIdVersionVersionNumber: t.procedure
    .input(
      type({
        id: 'string',
        versionNumber: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentStates: t.procedure.output(type(ContentStateSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWikiRestApiContentbodyConvertAsyncTo: t.procedure
    .input(
      type({
        to: "'export_view'",
        'expand?': 'string[]',
        'spaceKeyContext?': 'string',
        'contentIdContext?': 'string',
        'allowCache?': 'boolean',
        'embeddedContentRender?': "'current' | 'version-at-save'",
        value: type('string').describe('The body of the content in the relevant format.'),
        representation: type(
          "'view' | 'export_view' | 'styled_view' | 'storage' | 'editor' | 'editor2' | 'anonymous_export_view' | 'wiki' | 'atlas_doc_format' | 'plain' | 'raw'",
        ).describe(
          "The content format type. Set the value of this property to\nthe name of the format being used, e.g. 'storage'.",
        ),
      }),
    )
    .output(AsyncIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentbodyConvertAsyncId: t.procedure
    .input(type({ id: 'string' }))
    .output(AsyncContentBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiContentbodyConvertAsyncBulkTasks: t.procedure
    .input(type({ ids: 'string[]' }))
    .output(AsyncContentBodyArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiContentbodyConvertAsyncBulkTasks: t.procedure
    .input(BulkContentBodyConversionInputSchema)
    .output(AsyncIdArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiLabel: t.procedure
    .input(
      type({
        name: 'string',
        'type?': "'page' | 'blogpost' | 'attachment' | 'page_template'",
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(LabelDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiGroup: t.procedure
    .input(
      type({
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'accessType?': "'user' | 'admin' | 'site-admin'",
      }),
    )
    .output(GroupArrayWithLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiGroup: t.procedure
    .input(GroupNameSchema)
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiGroupById: t.procedure
    .input(type({ id: 'string' }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiGroupById: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWikiRestApiGroupPicker: t.procedure
    .input(
      type({
        query: 'string',
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'shouldReturnTotalSize?': 'boolean',
      }),
    )
    .output(GroupArrayWithLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiGroupGroupIdMembersByGroupId: t.procedure
    .input(
      type({
        groupId: 'string',
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'shouldReturnTotalSize?': 'boolean',
        'expand?': type("'operations' | 'personalSpace' | 'isExternalCollaborator'").array(),
      }),
    )
    .output(UserArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiGroupUserByGroupId: t.procedure
    .input(type({ groupId: 'string', accountId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiGroupUserByGroupId: t.procedure
    .input(
      type({ groupId: 'string', accountId: 'string', 'key?': 'string', 'username?': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiLongtask: t.procedure
    .input(
      type({
        'key?': 'string',
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .output(LongTaskStatusArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiLongtaskId: t.procedure
    .input(type({ id: 'string' }))
    .output(LongTaskStatusWithLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetType: t.procedure
    .input(
      type({
        relationName: 'string',
        sourceType: "'user' | 'content' | 'space'",
        sourceKey: 'string',
        targetType: "'user' | 'content' | 'space'",
        'sourceStatus?': 'string',
        'targetStatus?': 'string',
        'sourceVersion?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'targetVersion?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'expand?': type("'relationData' | 'source' | 'target'").array(),
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .output(RelationArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKey: t.procedure
    .input(
      type({
        relationName: 'string',
        sourceType: "'user' | 'content' | 'space'",
        sourceKey: 'string',
        targetType: "'user' | 'content' | 'space'",
        targetKey: 'string',
        'sourceStatus?': 'string',
        'targetStatus?': 'string',
        'sourceVersion?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'targetVersion?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'expand?': type("'relationData' | 'source' | 'target'").array(),
      }),
    )
    .output(RelationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKey: t.procedure
    .input(
      type({
        relationName: 'string',
        sourceType: "'user' | 'content' | 'space'",
        sourceKey: 'string',
        targetType: "'user' | 'content' | 'space'",
        targetKey: 'string',
        'sourceStatus?': 'string',
        'targetStatus?': 'string',
        'sourceVersion?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'targetVersion?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(RelationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiRelationRelationNameFromSourceTypeSourceKeyToTargetTypeTargetKey: t.procedure
    .input(
      type({
        relationName: 'string',
        sourceType: "'user' | 'content' | 'space'",
        sourceKey: 'string',
        targetType: "'user' | 'content' | 'space'",
        targetKey: 'string',
        'sourceStatus?': 'string',
        'targetStatus?': 'string',
        'sourceVersion?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'targetVersion?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiRelationRelationNameToTargetTypeTargetKeyFromSourceType: t.procedure
    .input(
      type({
        relationName: 'string',
        sourceType: "'user' | 'content' | 'space'",
        targetType: "'user' | 'content' | 'space'",
        targetKey: 'string',
        'sourceStatus?': 'string',
        'targetStatus?': 'string',
        'sourceVersion?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'targetVersion?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'expand?': type("'relationData' | 'source' | 'target'").array(),
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .output(RelationArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSearch: t.procedure
    .input(
      type({
        cql: 'string',
        'cqlcontext?': 'string',
        'cursor?': 'string',
        'next?': 'boolean',
        'prev?': 'boolean',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'includeArchivedSpaces?': 'boolean',
        'excludeCurrentSpaces?': 'boolean',
        'excerpt?':
          "'highlight' | 'indexed' | 'none' | 'highlight_unescaped' | 'indexed_unescaped'",
        'sitePermissionTypeFilter?': "'all' | 'externalCollaborator' | 'none'",
        '_?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'expand?': 'string[]',
      }),
    )
    .output(SearchPageResponseSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSearchUser: t.procedure
    .input(
      type({
        cql: 'string',
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'expand?': 'string[]',
        'sitePermissionTypeFilter?': "'all' | 'externalCollaborator' | 'none'",
      }),
    )
    .output(SearchPageResponseSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSettingsLookandfeel: t.procedure
    .input(type({ 'spaceKey?': 'string' }))
    .output(LookAndFeelSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiSettingsLookandfeel: t.procedure
    .input(LookAndFeelSelectionSchema)
    .output(LookAndFeelSelectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiSettingsLookandfeelCustom: t.procedure
    .input(
      type({
        'spaceKey?': 'string',
        headings: type({ color: 'string' }),
        links: type({ color: 'string' }),
        menus: MenusLookAndFeelSchema,
        header: HeaderLookAndFeelSchema,
        'horizontalHeader?': HorizontalHeaderLookAndFeelSchema,
        content: ContentLookAndFeelSchema,
        bordersAndDividers: type({ color: 'string' }),
        'spaceReference?': type(type({})).or('null'),
      }),
    )
    .output(LookAndFeelWithLinksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiSettingsLookandfeelCustom: t.procedure
    .input(type({ 'spaceKey?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSettingsSystemInfo: t.procedure.output(SystemInfoEntitySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWikiRestApiSettingsTheme: t.procedure
    .input(
      type({
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .output(ThemeArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSettingsThemeSelected: t.procedure.output(ThemeSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWikiRestApiSettingsThemeThemeKey: t.procedure
    .input(type({ themeKey: 'string' }))
    .output(ThemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiSpace: t.procedure
    .input(SpaceCreateSchema)
    .output(SpaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiSpacePrivate: t.procedure
    .input(SpaceCreateSchema)
    .output(SpaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiSpaceSpaceKey: t.procedure
    .input(
      type({
        spaceKey: 'string',
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        )
          .or('null')
          .describe('The updated name of the space.'),
        'description?': SpaceDescriptionCreateSchema,
        'homepage?': type(type({})).or('null').describe('The updated homepage for this space'),
        'type?': type('string').describe('The updated type for this space.'),
        'status?': type('string | null').describe('The updated status for this space.'),
      }),
    )
    .output(SpaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiSpaceSpaceKey: t.procedure
    .input(type({ spaceKey: 'string' }))
    .output(LongTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiSpaceSpaceKeyPermission: t.procedure
    .input(
      type({
        spaceKey: 'string',
        subject: PermissionSubjectSchema,
        operation: type({
          key: "'administer' | 'archive' | 'copy' | 'create' | 'delete' | 'export' | 'move' | 'purge' | 'purge_version' | 'read' | 'restore' | 'restrict_content' | 'update' | 'use'",
          target: type("'page' | 'blogpost' | 'comment' | 'attachment' | 'space'").describe(
            'The space or content type that the operation applies to.',
          ),
        }),
        '_links?': GenericLinksSchema,
      }),
    )
    .output(SpacePermissionV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiSpaceSpaceKeyPermissionCustomContent: t.procedure
    .input(
      type({
        spaceKey: 'string',
        subject: PermissionSubjectSchema,
        operations: type(
          type({
            key: type("'read' | 'create' | 'delete'").describe('The operation type'),
            target: type('string').describe('The custom content type'),
            access: type('boolean').describe('Grant or restrict access'),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiSpaceSpaceKeyPermissionId: t.procedure
    .input(type({ spaceKey: 'string', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeySettings: t.procedure
    .input(type({ spaceKey: 'string' }))
    .output(SpaceSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiSpaceSpaceKeySettings: t.procedure
    .input(
      type({
        spaceKey: 'string',
        'routeOverrideEnabled?': type('boolean').describe(
          'Defines whether an override for the space home should be used. This is\nused in conjunction with a space theme provided by an app. For\nexample, if this property is set to true, a theme can display a page\nother than the space homepage when users visit the root URL for a\nspace. This property allows apps to provide content-only theming\nwithout overriding the space home.',
        ),
        'contentMode?': type("'standard' | 'compact' | null").describe(
          'The content rendering mode for the space. Controls spacing and typography\nin the editor and renderer. Valid values are "standard" and "compact".\nWhen set to "compact", content is rendered more densely with smaller\nspacing and typography.',
        ),
      }),
    )
    .output(SpaceSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeyState: t.procedure
    .input(type({ spaceKey: 'string' }))
    .output(
      type(ContentStateSchema)
        .array()
        .describe('Space suggested content states that users can choose from'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeyStateSettings: t.procedure
    .input(type({ spaceKey: 'string' }))
    .output(ContentStateSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeyStateContent: t.procedure
    .input(
      type({
        spaceKey: 'string',
        'state-id': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'expand?': 'string[]',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .output(ContentArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeyTheme: t.procedure
    .input(type({ spaceKey: 'string' }))
    .output(ThemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiSpaceSpaceKeyTheme: t.procedure
    .input(
      type({
        spaceKey: 'string',
        themeKey: type('string').describe('The key of the theme to be set as the space theme.'),
      }),
    )
    .output(ThemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiSpaceSpaceKeyTheme: t.procedure
    .input(type({ spaceKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeyWatch: t.procedure
    .input(type({ spaceKey: 'string', 'start?': 'string', 'limit?': 'string' }))
    .output(SpaceWatchArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiSpaceSpaceKeyLabel: t.procedure
    .input(
      type({
        spaceKey: 'string',
        'prefix?': "'global' | 'my' | 'team'",
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .output(LabelArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiSpaceSpaceKeyLabel: t.procedure
    .input(type({ spaceKey: 'string', body: type(LabelCreateSchema).array() }))
    .output(LabelArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiSpaceSpaceKeyLabel: t.procedure
    .input(type({ spaceKey: 'string', name: 'string', 'prefix?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiTemplate: t.procedure
    .input(ContentTemplateUpdateSchema)
    .output(ContentTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiTemplate: t.procedure
    .input(ContentTemplateCreateSchema)
    .output(ContentTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiTemplateBlueprint: t.procedure
    .input(
      type({
        'spaceKey?': 'string',
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'expand?': type("'body' | 'body.storage'").array(),
      }),
    )
    .output(BlueprintTemplateArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiTemplatePage: t.procedure
    .input(
      type({
        'spaceKey?': 'string',
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'expand?': type("'body' | 'body.storage'").array(),
      }),
    )
    .output(ContentTemplateArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiTemplateContentTemplateId: t.procedure
    .input(
      type({ contentTemplateId: 'string', 'expand?': type("'body' | 'body.storage'").array() }),
    )
    .output(ContentTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiTemplateContentTemplateId: t.procedure
    .input(type({ contentTemplateId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUser: t.procedure
    .input(
      type({
        accountId: 'string',
        'expand?': type("'operations' | 'personalSpace' | 'isExternalCollaborator'").array(),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserAnonymous: t.procedure
    .input(type({ 'expand?': "'operations'[]" }))
    .output(UserAnonymousSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserCurrent: t.procedure
    .input(
      type({
        'expand?': type("'operations' | 'personalSpace' | 'isExternalCollaborator'").array(),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserMemberof: t.procedure
    .input(
      type({
        accountId: 'string',
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .output(GroupArrayWithLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserBulk: t.procedure
    .input(
      type({
        accountId: 'string',
        'expand?': type("'operations' | 'personalSpace' | 'isExternalCollaborator'").array(),
      }),
    )
    .output(BulkUserLookupArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserWatchContentContentId: t.procedure
    .input(
      type({
        contentId: 'string',
        'key?': 'string',
        'username?': 'string',
        'accountId?': 'string',
      }),
    )
    .output(UserWatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiUserWatchContentContentId: t.procedure
    .input(
      type({
        contentId: 'string',
        'key?': 'string',
        'username?': 'string',
        'accountId?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiUserWatchContentContentId: t.procedure
    .input(
      type({
        contentId: 'string',
        'key?': 'string',
        'username?': 'string',
        'accountId?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserWatchLabelLabelName: t.procedure
    .input(
      type({
        labelName: 'string',
        'key?': 'string',
        'username?': 'string',
        'accountId?': 'string',
      }),
    )
    .output(UserWatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiUserWatchLabelLabelName: t.procedure
    .input(
      type({
        labelName: 'string',
        'key?': 'string',
        'username?': 'string',
        'accountId?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiUserWatchLabelLabelName: t.procedure
    .input(
      type({
        labelName: 'string',
        'key?': 'string',
        'username?': 'string',
        'accountId?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserWatchSpaceSpaceKey: t.procedure
    .input(
      type({ spaceKey: 'string', 'key?': 'string', 'username?': 'string', 'accountId?': 'string' }),
    )
    .output(UserWatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiUserWatchSpaceSpaceKey: t.procedure
    .input(
      type({ spaceKey: 'string', 'key?': 'string', 'username?': 'string', 'accountId?': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiUserWatchSpaceSpaceKey: t.procedure
    .input(
      type({ spaceKey: 'string', 'key?': 'string', 'username?': 'string', 'accountId?': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserEmail: t.procedure
    .input(type({ accountId: 'string' }))
    .output(AccountIdEmailRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserEmailBulk: t.procedure
    .input(type({ accountId: 'string[]' }))
    .output(AccountIdEmailRecordArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestAtlassianConnect1AppModuleDynamic: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWikiRestAtlassianConnect1AppModuleDynamic: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteWikiRestAtlassianConnect1AppModuleDynamic: t.procedure
    .input(type({ moduleKey: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiAnalyticsContentContentIdViews: t.procedure
    .input(type({ contentId: 'string', 'fromDate?': 'string' }))
    .output(
      type({
        'id?': type('number.integer').describe('The content ID.'),
        'count?': type('number.integer').describe('The total number of views for the content.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiAnalyticsContentContentIdViewers: t.procedure
    .input(type({ contentId: 'string', 'fromDate?': 'string' }))
    .output(
      type({
        'id?': type('number.integer').describe('The content ID.'),
        'count?': type('number.integer').describe(
          'The total number of distinct viewers for the content.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserUserIdProperty: t.procedure
    .input(
      type({
        userId: 'string',
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 25',
      }),
    )
    .output(UserPropertyKeyArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWikiRestApiUserUserIdPropertyKey: t.procedure
    .input(type({ userId: 'string', key: type('string').and(/^[-_a-zA-Z0-9]+$/) }))
    .output(UserPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWikiRestApiUserUserIdPropertyKey: t.procedure
    .input(
      type({
        userId: 'string',
        key: type('string').and(/^[-_a-zA-Z0-9]+$/),
        value: type({ '+': 'delete' }).describe('The value of the user property.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWikiRestApiUserUserIdPropertyKey: t.procedure
    .input(
      type({
        userId: 'string',
        key: type('string').and(/^[-_a-zA-Z0-9]+$/),
        value: type({ '+': 'delete' }).describe('The value of the user property.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWikiRestApiUserUserIdPropertyKey: t.procedure
    .input(type({ userId: 'string', key: type('string').and(/^[-_a-zA-Z0-9]+$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
