import { t, type UnwrapSchema } from 'elysia'

export const CmsModel = {
  getCmsPages202609LandingPagesGetPageQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    archived: t.Optional(t.Boolean({ example: null })),
    createdAfter: t.Optional(t.Date({ example: null })),
    createdAt: t.Optional(t.Date({ example: null })),
    createdBefore: t.Optional(t.Date({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    property: t.Optional(t.String({ example: null })),
    sort: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    updatedAfter: t.Optional(t.Date({ example: null })),
    updatedAt: t.Optional(t.Date({ example: null })),
    updatedBefore: t.Optional(t.Date({ example: null })),
  }),
  postCmsPages202609LandingPagesBatchReadReadBatchQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  postCmsPages202609LandingPagesBatchUpdateUpdateBatchQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  getCmsPages202609LandingPagesFoldersGetFoldersPageQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    archived: t.Optional(t.Boolean({ example: null })),
    createdAfter: t.Optional(t.Date({ example: null })),
    createdAt: t.Optional(t.Date({ example: null })),
    createdBefore: t.Optional(t.Date({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    property: t.Optional(t.String({ example: null })),
    sort: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    updatedAfter: t.Optional(t.Date({ example: null })),
    updatedAt: t.Optional(t.Date({ example: null })),
    updatedBefore: t.Optional(t.Date({ example: null })),
  }),
  postCmsPages202609LandingPagesFoldersBatchReadReadFoldersQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  postCmsPages202609LandingPagesFoldersBatchUpdateUpdateFoldersQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  getCmsPages202609LandingPagesFoldersObjectIdGetFolderByIdParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  getCmsPages202609LandingPagesFoldersObjectIdGetFolderByIdQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
    property: t.Optional(t.String({ example: null })),
  }),
  deleteCmsPages202609LandingPagesFoldersObjectIdArchiveFolderParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  deleteCmsPages202609LandingPagesFoldersObjectIdArchiveFolderQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  patchCmsPages202609LandingPagesFoldersObjectIdUpdateFolderParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  patchCmsPages202609LandingPagesFoldersObjectIdUpdateFolderQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  getCmsPages202609LandingPagesFoldersObjectIdRevisionsGetFolderPreviousVersionsParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  getCmsPages202609LandingPagesFoldersObjectIdRevisionsGetFolderPreviousVersionsQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    before: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdGetFolderPreviousVersionParams:
    t.Object({ objectId: t.String({ example: null }), revisionId: t.String({ example: null }) }),
  postCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdRestoreRestoreFolderPreviousVersionParams:
    t.Object({ objectId: t.String({ example: null }), revisionId: t.String({ example: null }) }),
  getCmsPages202609LandingPagesObjectIdGetByIdParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  getCmsPages202609LandingPagesObjectIdGetByIdQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
    property: t.Optional(t.String({ example: null })),
  }),
  deleteCmsPages202609LandingPagesObjectIdArchiveParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  deleteCmsPages202609LandingPagesObjectIdArchiveQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  patchCmsPages202609LandingPagesObjectIdUpdateParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  patchCmsPages202609LandingPagesObjectIdUpdateQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  getCmsPages202609LandingPagesObjectIdDraftGetDraftByIdParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  patchCmsPages202609LandingPagesObjectIdDraftUpdateDraftParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  postCmsPages202609LandingPagesObjectIdDraftPushLivePushLiveParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  postCmsPages202609LandingPagesObjectIdDraftResetResetDraftParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  getCmsPages202609LandingPagesObjectIdRevisionsGetPreviousVersionsParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  getCmsPages202609LandingPagesObjectIdRevisionsGetPreviousVersionsQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    before: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getCmsPages202609LandingPagesObjectIdRevisionsRevisionIdGetPreviousVersionParams: t.Object({
    objectId: t.String({ example: null }),
    revisionId: t.String({ example: null }),
  }),
  postCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreRestorePreviousVersionParams:
    t.Object({ objectId: t.String({ example: null }), revisionId: t.String({ example: null }) }),
  postCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreToDraftRestorePreviousVersionToDraftParams:
    t.Object({
      objectId: t.String({ example: null }),
      revisionId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  getCmsPages202609SitePagesGetPageQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    archived: t.Optional(t.Boolean({ example: null })),
    createdAfter: t.Optional(t.Date({ example: null })),
    createdAt: t.Optional(t.Date({ example: null })),
    createdBefore: t.Optional(t.Date({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    property: t.Optional(t.String({ example: null })),
    sort: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    updatedAfter: t.Optional(t.Date({ example: null })),
    updatedAt: t.Optional(t.Date({ example: null })),
    updatedBefore: t.Optional(t.Date({ example: null })),
  }),
  postCmsPages202609SitePagesBatchReadReadBatchQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  postCmsPages202609SitePagesBatchUpdateUpdateBatchQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  getCmsPages202609SitePagesObjectIdGetByIdParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  getCmsPages202609SitePagesObjectIdGetByIdQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
    property: t.Optional(t.String({ example: null })),
  }),
  deleteCmsPages202609SitePagesObjectIdArchiveParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  deleteCmsPages202609SitePagesObjectIdArchiveQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  patchCmsPages202609SitePagesObjectIdUpdateParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  patchCmsPages202609SitePagesObjectIdUpdateQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  getCmsPages202609SitePagesObjectIdDraftGetDraftByIdParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  patchCmsPages202609SitePagesObjectIdDraftUpdateDraftParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  postCmsPages202609SitePagesObjectIdDraftPushLivePushLiveParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  postCmsPages202609SitePagesObjectIdDraftResetResetDraftParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  getCmsPages202609SitePagesObjectIdRevisionsGetPreviousVersionsParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  getCmsPages202609SitePagesObjectIdRevisionsGetPreviousVersionsQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    before: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getCmsPages202609SitePagesObjectIdRevisionsRevisionIdGetPreviousVersionParams: t.Object({
    objectId: t.String({ example: null }),
    revisionId: t.String({ example: null }),
  }),
  postCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreRestorePreviousVersionParams:
    t.Object({ objectId: t.String({ example: null }), revisionId: t.String({ example: null }) }),
  postCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreToDraftRestorePreviousVersionToDraftParams:
    t.Object({
      objectId: t.String({ example: null }),
      revisionId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
} as const

export type CmsModel = { [k in keyof typeof CmsModel]: UnwrapSchema<(typeof CmsModel)[k]> }
