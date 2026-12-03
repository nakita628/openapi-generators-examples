import { t, type UnwrapSchema } from 'elysia'
import {
  ContentIdSchema,
  ContentRestrictionSchema,
  ContentStateSchema,
  GenericLinksSchema,
  LabelCreateSchema,
  LabelCreateArraySchema,
} from '../../components/schemas'

export const WikiModel = {
  getAuditRecordsQuery: t.Object({
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
    searchString: t.Optional(t.String()),
    start: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 1000 }),
    ),
  }),
  exportAuditRecordsQuery: t.Object({
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
    searchString: t.Optional(t.String()),
    format: t.Optional(t.UnionEnum(['csv', 'zip'], { default: 'csv' })),
  }),
  getAuditRecordsForTimePeriodQuery: t.Object({
    number: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 3 })),
    units: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: 'MONTHS' },
      ),
    ),
    searchString: t.Optional(t.String()),
    start: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 1000 }),
    ),
  }),
  archivePagesBody: t.Object({
    pages: t.Optional(
      t.Array(
        t.Object({
          id: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The `id` of the page to be archived.',
          }),
        }),
      ),
    ),
  }),
  publishSharedDraftParams: t.Object({ draftId: t.String() }),
  publishSharedDraftQuery: t.Object({
    status: t.Optional(t.String({ default: 'draft' })),
    expand: t.Optional(t.Array(t.String())),
  }),
  publishLegacyDraftParams: t.Object({ draftId: t.String() }),
  publishLegacyDraftQuery: t.Object({
    status: t.Optional(t.String({ default: 'draft' })),
    expand: t.Optional(t.Array(t.String())),
  }),
  searchContentByCQLQuery: t.Object({
    cql: t.String(),
    cqlcontext: t.Optional(t.String()),
    expand: t.Optional(t.Array(t.String())),
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 25 })),
  }),
  deletePageTreeParams: t.Object({ pageId: t.String() }),
  movePageParams: t.Object({
    pageId: t.String(),
    position: t.UnionEnum(['before', 'after', 'append'], { default: undefined }),
    targetId: t.String(),
  }),
  movePageResponse200: t.Object({ pageId: t.Optional(ContentIdSchema) }),
  createOrUpdateAttachmentsParams: t.Object({ pageId: t.String() }),
  createOrUpdateAttachmentsQuery: t.Object({
    status: t.Optional(t.UnionEnum(['current', 'draft'], { default: 'current' })),
  }),
  createOrUpdateAttachmentsBody: t.Form({
    file: t.File({
      description: 'The relative location and name of the attachment to be added to\nthe content.',
    }),
    comment: t.Optional(
      t.File({
        description:
          "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
      }),
    ),
    minorEdit: t.File({
      description:
        "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
    }),
  }),
  createAttachmentParams: t.Object({ pageId: t.String() }),
  createAttachmentQuery: t.Object({
    status: t.Optional(t.UnionEnum(['current', 'draft'], { default: 'current' })),
  }),
  createAttachmentBody: t.Form({
    file: t.File({
      description: 'The relative location and name of the attachment to be added to\nthe content.',
    }),
    comment: t.Optional(
      t.File({
        description:
          "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
      }),
    ),
    minorEdit: t.File({
      description:
        "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
    }),
  }),
  updateAttachmentPropertiesParams: t.Object({ pageId: t.String(), attachmentId: t.String() }),
  updateAttachmentDataParams: t.Object({ pageId: t.String(), attachmentId: t.String() }),
  updateAttachmentDataBody: t.Form({
    file: t.File({
      description: 'The relative location and name of the attachment to be added to\nthe content.',
    }),
    comment: t.Optional(
      t.File({
        description:
          "The comment for the attachment that is being added.\nIf you specify a comment, then every file must have a comment and\nthe comments must be in the same order as the files. Alternatively,\ndon't specify any comments.",
      }),
    ),
    minorEdit: t.File({
      description:
        "If `minorEdits` is set to 'true', no notification email or activity stream\nwill be generated when the attachment is added to the content.",
    }),
  }),
  downloadAttatchmentParams: t.Object({ pageId: t.String(), attachmentId: t.String() }),
  downloadAttatchmentQuery: t.Object({
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    status: t.Optional(t.Array(t.String())),
  }),
  getContentDescendantsParams: t.Object({ pageId: t.String() }),
  getContentDescendantsQuery: t.Object({
    expand: t.Optional(
      t.Array(t.UnionEnum(['attachment', 'comment', 'page'], { default: undefined })),
    ),
  }),
  getDescendantsOfTypeParams: t.Object({
    pageId: t.String(),
    type: t.UnionEnum(['page', 'comment', 'attachment'], { default: undefined }),
  }),
  getDescendantsOfTypeQuery: t.Object({
    depth: t.Optional(
      t.UnionEnum(['all', 'root', '<any positive integer argument in the range of 1 and 100>'], {
        default: 'all',
      }),
    ),
    expand: t.Optional(t.Array(t.String())),
    start: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 25 })),
  }),
  getMacroBodyByMacroIdParams: t.Object({
    pageId: t.String(),
    version: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    macroId: t.String(),
  }),
  getAndConvertMacroBodyByMacroIdParams: t.Object({
    pageId: t.String(),
    version: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    macroId: t.String(),
    to: t.String(),
  }),
  getAndConvertMacroBodyByMacroIdQuery: t.Object({
    expand: t.Optional(t.Array(t.String())),
    spaceKeyContext: t.Optional(t.String()),
    embeddedContentRender: t.Optional(
      t.UnionEnum(['current', 'version-at-save'], { default: 'current' }),
    ),
  }),
  getAndAsyncConvertMacroBodyByMacroIdParams: t.Object({
    pageId: t.String(),
    version: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    macroId: t.String(),
    to: t.UnionEnum(['export_view', 'view', 'styled_view'], { default: undefined }),
  }),
  getAndAsyncConvertMacroBodyByMacroIdQuery: t.Object({
    expand: t.Optional(t.Array(t.String())),
    allowCache: t.Optional(t.Boolean({ default: false })),
    spaceKeyContext: t.Optional(t.String()),
    embeddedContentRender: t.Optional(
      t.UnionEnum(['current', 'version-at-save'], { default: 'current' }),
    ),
  }),
  addLabelsToContentParams: t.Object({ pageId: t.String() }),
  addLabelsToContentBody: t.Union([LabelCreateArraySchema, LabelCreateSchema]),
  removeLabelFromContentUsingQueryParameterParams: t.Object({ pageId: t.String() }),
  removeLabelFromContentUsingQueryParameterQuery: t.Object({ name: t.String() }),
  removeLabelFromContentParams: t.Object({ pageId: t.String(), label: t.String() }),
  getWatchesForPageParams: t.Object({ pageId: t.String() }),
  getWatchesForPageQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 200 }),
    ),
  }),
  getWatchesForSpaceParams: t.Object({ pageId: t.String() }),
  getWatchesForSpaceQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 200 }),
    ),
  }),
  copyPageHierarchyParams: t.Object({ pageId: t.String() }),
  copyPageParams: t.Object({ pageId: t.String() }),
  copyPageQuery: t.Object({ expand: t.Optional(t.Array(t.String())) }),
  checkContentPermissionParams: t.Object({ pageId: t.String() }),
  getRestrictionsParams: t.Object({ pageId: t.String() }),
  getRestrictionsQuery: t.Object({
    expand: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'restrictions.user',
            'read.restrictions.user',
            'update.restrictions.user',
            'restrictions.group',
            'read.restrictions.group',
            'update.restrictions.group',
            'content',
          ],
          { default: undefined },
        ),
      ),
    ),
    start: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 100 }),
    ),
  }),
  updateRestrictionsParams: t.Object({ pageId: t.String() }),
  updateRestrictionsQuery: t.Object({
    expand: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'restrictions.user',
            'read.restrictions.user',
            'update.restrictions.user',
            'restrictions.group',
            'read.restrictions.group',
            'update.restrictions.group',
            'content',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  addRestrictionsParams: t.Object({ pageId: t.String() }),
  addRestrictionsQuery: t.Object({
    expand: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'restrictions.user',
            'read.restrictions.user',
            'update.restrictions.user',
            'restrictions.group',
            'read.restrictions.group',
            'update.restrictions.group',
            'content',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  deleteRestrictionsParams: t.Object({ pageId: t.String() }),
  deleteRestrictionsQuery: t.Object({
    expand: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'restrictions.user',
            'read.restrictions.user',
            'update.restrictions.user',
            'restrictions.group',
            'read.restrictions.group',
            'update.restrictions.group',
            'content',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getRestrictionsByOperationParams: t.Object({ pageId: t.String() }),
  getRestrictionsByOperationQuery: t.Object({
    expand: t.Optional(
      t.Array(
        t.UnionEnum(['restrictions.user', 'restrictions.group', 'content'], { default: undefined }),
      ),
    ),
  }),
  getRestrictionsByOperationResponse200: t.Record(
    t.String(),
    t.Object({
      operationType: t.Optional(ContentRestrictionSchema),
      _links: t.Optional(GenericLinksSchema),
    }),
  ),
  getRestrictionsForOperationParams: t.Object({
    pageId: t.String(),
    operationKey: t.UnionEnum(['read', 'update'], { default: undefined }),
  }),
  getRestrictionsForOperationQuery: t.Object({
    expand: t.Optional(
      t.Array(
        t.UnionEnum(['restrictions.user', 'restrictions.group', 'content'], { default: undefined }),
      ),
    ),
    start: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 100 }),
    ),
  }),
  getIndividualGroupRestrictionStatusByGroupIdParams: t.Object({
    pageId: t.String(),
    operationKey: t.UnionEnum(['read', 'update'], { default: undefined }),
    groupId: t.String(),
  }),
  addGroupToContentRestrictionByGroupIdParams: t.Object({
    pageId: t.String(),
    operationKey: t.UnionEnum(['read', 'update'], { default: undefined }),
    groupId: t.String(),
  }),
  removeGroupFromContentRestrictionParams: t.Object({
    pageId: t.String(),
    operationKey: t.UnionEnum(['read', 'update'], { default: undefined }),
    groupId: t.String(),
  }),
  getContentRestrictionStatusForUserParams: t.Object({
    pageId: t.String(),
    operationKey: t.String(),
  }),
  getContentRestrictionStatusForUserQuery: t.Object({
    key: t.Optional(t.String()),
    username: t.Optional(t.String()),
    accountId: t.Optional(t.String()),
  }),
  addUserToContentRestrictionParams: t.Object({ pageId: t.String(), operationKey: t.String() }),
  addUserToContentRestrictionQuery: t.Object({
    key: t.Optional(t.String()),
    username: t.Optional(t.String()),
    accountId: t.Optional(t.String()),
  }),
  removeUserFromContentRestrictionParams: t.Object({
    pageId: t.String(),
    operationKey: t.UnionEnum(['read', 'update'], { default: undefined }),
  }),
  removeUserFromContentRestrictionQuery: t.Object({
    key: t.Optional(t.String()),
    username: t.Optional(t.String()),
    accountId: t.Optional(t.String()),
  }),
  getContentStateParams: t.Object({ pageId: t.String() }),
  getContentStateQuery: t.Object({
    status: t.Optional(t.UnionEnum(['current', 'draft', 'archived'], { default: 'current' })),
  }),
  setContentStateParams: t.Object({ pageId: t.String() }),
  setContentStateQuery: t.Object({
    status: t.UnionEnum(['current', 'draft'], { default: undefined }),
  }),
  removeContentStateParams: t.Object({ pageId: t.String() }),
  removeContentStateQuery: t.Object({
    status: t.Optional(t.UnionEnum(['current', 'draft'], { default: undefined })),
  }),
  getAvailableContentStatesParams: t.Object({ pageId: t.String() }),
  restoreContentVersionParams: t.Object({ pageId: t.String() }),
  restoreContentVersionQuery: t.Object({ expand: t.Optional(t.Array(t.String())) }),
  deleteContentVersionParams: t.Object({
    pageId: t.String(),
    versionNumber: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getCustomContentStatesResponse200: t.Array(ContentStateSchema),
  asyncConvertContentBodyRequestParams: t.Object({ id: t.Literal('export_view') }),
  asyncConvertContentBodyRequestQuery: t.Object({
    expand: t.Optional(t.Array(t.String())),
    spaceKeyContext: t.Optional(t.String()),
    contentIdContext: t.Optional(t.String()),
    allowCache: t.Optional(t.Boolean({ default: false })),
    embeddedContentRender: t.Optional(
      t.UnionEnum(['current', 'version-at-save'], { default: 'current' }),
    ),
  }),
  asyncConvertContentBodyResponseParams: t.Object({ id: t.String() }),
  bulkAsyncConvertContentBodyResponseQuery: t.Object({ ids: t.Array(t.String()) }),
  getAllLabelContentQuery: t.Object({
    name: t.String({ default: null }),
    type: t.Optional(
      t.UnionEnum(['page', 'blogpost', 'attachment', 'page_template'], { default: null }),
    ),
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 200 }),
    ),
  }),
  getGroupsQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 200 }),
    ),
    accessType: t.Optional(t.UnionEnum(['user', 'admin', 'site-admin'], { default: null })),
  }),
  getGroupByGroupIdQuery: t.Object({ id: t.String() }),
  removeGroupByIdQuery: t.Object({ id: t.String() }),
  searchGroupsQuery: t.Object({
    query: t.String(),
    start: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 200 }),
    ),
    shouldReturnTotalSize: t.Optional(t.Boolean({ default: false })),
  }),
  getGroupMembersByGroupIdParams: t.Object({ groupId: t.String() }),
  getGroupMembersByGroupIdQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 200 }),
    ),
    shouldReturnTotalSize: t.Optional(t.Boolean({ default: false })),
    expand: t.Optional(
      t.Array(
        t.UnionEnum(['operations', 'personalSpace', 'isExternalCollaborator'], {
          default: undefined,
        }),
      ),
    ),
  }),
  addUserToGroupByGroupIdQuery: t.Object({ groupId: t.String() }),
  removeMemberFromGroupByGroupIdQuery: t.Object({
    groupId: t.String(),
    accountId: t.String(),
    key: t.Optional(t.String()),
    username: t.Optional(t.String()),
  }),
  getTasksQuery: t.Object({
    key: t.Optional(t.String()),
    start: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 100 }),
    ),
  }),
  getTaskParams: t.Object({ id: t.String() }),
  findTargetFromSourceParams: t.Object({
    relationName: t.String(),
    sourceType: t.UnionEnum(['user', 'content', 'space'], { default: undefined }),
    sourceKey: t.String(),
    targetType: t.UnionEnum(['user', 'content', 'space'], { default: undefined }),
  }),
  findTargetFromSourceQuery: t.Object({
    sourceStatus: t.Optional(t.String()),
    targetStatus: t.Optional(t.String()),
    sourceVersion: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    targetVersion: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    expand: t.Optional(
      t.Array(t.UnionEnum(['relationData', 'source', 'target'], { default: undefined })),
    ),
    start: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 25 })),
  }),
  getRelationshipParams: t.Object({
    relationName: t.String(),
    sourceType: t.UnionEnum(['user', 'content', 'space'], { default: undefined }),
    sourceKey: t.String(),
    targetType: t.UnionEnum(['user', 'content', 'space'], { default: undefined }),
    targetKey: t.String(),
  }),
  getRelationshipQuery: t.Object({
    sourceStatus: t.Optional(t.String()),
    targetStatus: t.Optional(t.String()),
    sourceVersion: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    targetVersion: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    expand: t.Optional(
      t.Array(t.UnionEnum(['relationData', 'source', 'target'], { default: undefined })),
    ),
  }),
  createRelationshipParams: t.Object({
    relationName: t.String(),
    sourceType: t.UnionEnum(['user', 'content', 'space'], { default: undefined }),
    sourceKey: t.String(),
    targetType: t.UnionEnum(['user', 'content', 'space'], { default: undefined }),
    targetKey: t.String(),
  }),
  createRelationshipQuery: t.Object({
    sourceStatus: t.Optional(t.String()),
    targetStatus: t.Optional(t.String()),
    sourceVersion: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    targetVersion: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  deleteRelationshipParams: t.Object({
    relationName: t.String(),
    sourceType: t.UnionEnum(['user', 'content', 'space'], { default: undefined }),
    sourceKey: t.String(),
    targetType: t.UnionEnum(['user', 'content', 'space'], { default: undefined }),
    targetKey: t.String(),
  }),
  deleteRelationshipQuery: t.Object({
    sourceStatus: t.Optional(t.String()),
    targetStatus: t.Optional(t.String()),
    sourceVersion: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    targetVersion: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  findSourcesForTargetParams: t.Object({
    relationName: t.String(),
    sourceType: t.UnionEnum(['user', 'content', 'space'], { default: undefined }),
    targetType: t.UnionEnum(['user', 'content', 'space'], { default: undefined }),
    targetKey: t.String(),
  }),
  findSourcesForTargetQuery: t.Object({
    sourceStatus: t.Optional(t.String()),
    targetStatus: t.Optional(t.String()),
    sourceVersion: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    targetVersion: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    expand: t.Optional(
      t.Array(t.UnionEnum(['relationData', 'source', 'target'], { default: undefined })),
    ),
    start: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 25 })),
  }),
  searchByCQLQuery: t.Object({
    cql: t.String(),
    cqlcontext: t.Optional(t.String()),
    cursor: t.Optional(t.String()),
    next: t.Optional(t.Boolean({ default: false })),
    prev: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 25 })),
    start: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    includeArchivedSpaces: t.Optional(t.Boolean({ default: false })),
    excludeCurrentSpaces: t.Optional(t.Boolean({ default: false })),
    excerpt: t.Optional(
      t.UnionEnum(['highlight', 'indexed', 'none', 'highlight_unescaped', 'indexed_unescaped'], {
        default: 'highlight',
      }),
    ),
    sitePermissionTypeFilter: t.Optional(
      t.UnionEnum(['all', 'externalCollaborator', 'none'], { default: 'none' }),
    ),
    _: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    expand: t.Optional(t.Array(t.String())),
  }),
  searchUserQuery: t.Object({
    cql: t.String(),
    start: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 25 })),
    expand: t.Optional(t.Array(t.String())),
    sitePermissionTypeFilter: t.Optional(
      t.UnionEnum(['all', 'externalCollaborator', 'none'], { default: 'none' }),
    ),
  }),
  getLookAndFeelSettingsQuery: t.Object({ spaceKey: t.Optional(t.String()) }),
  updateLookAndFeelSettingsQuery: t.Object({ spaceKey: t.Optional(t.String()) }),
  resetLookAndFeelSettingsQuery: t.Object({ spaceKey: t.Optional(t.String()) }),
  getThemesQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 100 }),
    ),
  }),
  getThemeParams: t.Object({ themeKey: t.String() }),
  updateSpaceParams: t.Object({ spaceKey: t.String() }),
  deleteSpaceParams: t.Object({ spaceKey: t.String() }),
  addPermissionToSpaceParams: t.Object({ spaceKey: t.String() }),
  addCustomContentPermissionsParams: t.Object({ spaceKey: t.String() }),
  removePermissionParams: t.Object({
    spaceKey: t.String(),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getSpaceSettingsParams: t.Object({ spaceKey: t.String() }),
  updateSpaceSettingsParams: t.Object({ spaceKey: t.String() }),
  getSpaceContentStatesParams: t.Object({ spaceKey: t.String() }),
  getSpaceContentStatesResponse200: t.Array(ContentStateSchema, {
    description: 'Space suggested content states that users can choose from',
  }),
  getContentStateSettingsParams: t.Object({ spaceKey: t.String() }),
  getContentsWithStateParams: t.Object({ spaceKey: t.String() }),
  getContentsWithStateQuery: t.Object({
    'state-id': t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    expand: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 100, default: 25 })),
    start: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 })),
  }),
  getSpaceThemeParams: t.Object({ spaceKey: t.String() }),
  setSpaceThemeParams: t.Object({ spaceKey: t.String() }),
  resetSpaceThemeParams: t.Object({ spaceKey: t.String() }),
  getWatchersForSpaceParams: t.Object({ spaceKey: t.String() }),
  getWatchersForSpaceQuery: t.Object({
    start: t.Optional(t.String()),
    limit: t.Optional(t.String()),
  }),
  getLabelsForSpaceParams: t.Object({ spaceKey: t.String() }),
  getLabelsForSpaceQuery: t.Object({
    prefix: t.Optional(t.UnionEnum(['global', 'my', 'team'], { default: undefined })),
    start: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 200 }),
    ),
  }),
  addLabelsToSpaceParams: t.Object({ spaceKey: t.String() }),
  addLabelsToSpaceBody: t.Array(LabelCreateSchema),
  deleteLabelFromSpaceParams: t.Object({ spaceKey: t.String() }),
  deleteLabelFromSpaceQuery: t.Object({ name: t.String(), prefix: t.Optional(t.String()) }),
  getBlueprintTemplatesQuery: t.Object({
    spaceKey: t.Optional(t.String()),
    start: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 25 })),
    expand: t.Optional(t.Array(t.UnionEnum(['body', 'body.storage'], { default: undefined }))),
  }),
  getContentTemplatesQuery: t.Object({
    spaceKey: t.Optional(t.String()),
    start: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 25 })),
    expand: t.Optional(t.Array(t.UnionEnum(['body', 'body.storage'], { default: undefined }))),
  }),
  getContentTemplateParams: t.Object({ contentTemplateId: t.String() }),
  getContentTemplateQuery: t.Object({
    expand: t.Optional(t.Array(t.UnionEnum(['body', 'body.storage'], { default: undefined }))),
  }),
  removeTemplateParams: t.Object({ contentTemplateId: t.String() }),
  getUserQuery: t.Object({
    accountId: t.String(),
    expand: t.Optional(
      t.Array(
        t.UnionEnum(['operations', 'personalSpace', 'isExternalCollaborator'], {
          default: undefined,
        }),
      ),
    ),
  }),
  getAnonymousUserQuery: t.Object({ expand: t.Optional(t.Array(t.Literal('operations'))) }),
  getCurrentUserQuery: t.Object({
    expand: t.Optional(
      t.Array(
        t.UnionEnum(['operations', 'personalSpace', 'isExternalCollaborator'], {
          default: undefined,
        }),
      ),
    ),
  }),
  getGroupMembershipsForUserQuery: t.Object({
    accountId: t.String(),
    start: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 200 }),
    ),
  }),
  getBulkUserLookupQuery: t.Object({
    accountId: t.String(),
    expand: t.Optional(
      t.Array(
        t.UnionEnum(['operations', 'personalSpace', 'isExternalCollaborator'], {
          default: undefined,
        }),
      ),
    ),
  }),
  getContentWatchStatusParams: t.Object({ contentId: t.String() }),
  getContentWatchStatusQuery: t.Object({
    key: t.Optional(t.String()),
    username: t.Optional(t.String()),
    accountId: t.Optional(t.String()),
  }),
  addContentWatcherParams: t.Object({ contentId: t.String() }),
  addContentWatcherQuery: t.Object({
    key: t.Optional(t.String()),
    username: t.Optional(t.String()),
    accountId: t.Optional(t.String()),
  }),
  removeContentWatcherParams: t.Object({ contentId: t.String() }),
  removeContentWatcherQuery: t.Object({
    key: t.Optional(t.String()),
    username: t.Optional(t.String()),
    accountId: t.Optional(t.String()),
  }),
  removeContentWatcherHeaders: t.Object({ 'x-atlassian-token': t.String({ default: 'no-check' }) }),
  isWatchingLabelParams: t.Object({ labelName: t.String() }),
  isWatchingLabelQuery: t.Object({
    key: t.Optional(t.String()),
    username: t.Optional(t.String()),
    accountId: t.Optional(t.String()),
  }),
  addLabelWatcherParams: t.Object({ labelName: t.String() }),
  addLabelWatcherQuery: t.Object({
    key: t.Optional(t.String()),
    username: t.Optional(t.String()),
    accountId: t.Optional(t.String()),
  }),
  addLabelWatcherHeaders: t.Object({ 'x-atlassian-token': t.String({ default: 'no-check' }) }),
  removeLabelWatcherParams: t.Object({ labelName: t.String() }),
  removeLabelWatcherQuery: t.Object({
    key: t.Optional(t.String()),
    username: t.Optional(t.String()),
    accountId: t.Optional(t.String()),
  }),
  isWatchingSpaceParams: t.Object({ spaceKey: t.String() }),
  isWatchingSpaceQuery: t.Object({
    key: t.Optional(t.String()),
    username: t.Optional(t.String()),
    accountId: t.Optional(t.String()),
  }),
  addSpaceWatcherParams: t.Object({ spaceKey: t.String() }),
  addSpaceWatcherQuery: t.Object({
    key: t.Optional(t.String()),
    username: t.Optional(t.String()),
    accountId: t.Optional(t.String()),
  }),
  addSpaceWatcherHeaders: t.Object({ 'x-atlassian-token': t.String({ default: 'no-check' }) }),
  removeSpaceWatchParams: t.Object({ spaceKey: t.String() }),
  removeSpaceWatchQuery: t.Object({
    key: t.Optional(t.String()),
    username: t.Optional(t.String()),
    accountId: t.Optional(t.String()),
  }),
  getPrivacyUnsafeUserEmailQuery: t.Object({ accountId: t.String() }),
  getPrivacyUnsafeUserEmailBulkQuery: t.Object({ accountId: t.Array(t.String()) }),
  removeModulesQuery: t.Object({ moduleKey: t.Array(t.String()) }),
  getViewsParams: t.Object({ contentId: t.String() }),
  getViewsQuery: t.Object({ fromDate: t.Optional(t.String()) }),
  getViewsResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The content ID.' })),
    count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of views for the content.',
      }),
    ),
  }),
  getViewersParams: t.Object({ contentId: t.String() }),
  getViewersQuery: t.Object({ fromDate: t.Optional(t.String()) }),
  getViewersResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The content ID.' })),
    count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of distinct viewers for the content.',
      }),
    ),
  }),
  getUserPropertiesParams: t.Object({ userId: t.String() }),
  getUserPropertiesQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 25, default: 5 })),
  }),
  getUserPropertyParams: t.Object({
    userId: t.String(),
    key: t.String({ pattern: '^[-_a-zA-Z0-9]+$' }),
  }),
  updateUserPropertyParams: t.Object({
    userId: t.String(),
    key: t.String({ pattern: '^[-_a-zA-Z0-9]+$' }),
  }),
  createUserPropertyParams: t.Object({
    userId: t.String(),
    key: t.String({ pattern: '^[-_a-zA-Z0-9]+$' }),
  }),
  deleteUserPropertyParams: t.Object({
    userId: t.String(),
    key: t.String({ pattern: '^[-_a-zA-Z0-9]+$' }),
  }),
} as const

export type WikiModel = { [k in keyof typeof WikiModel]: UnwrapSchema<(typeof WikiModel)[k]> }
