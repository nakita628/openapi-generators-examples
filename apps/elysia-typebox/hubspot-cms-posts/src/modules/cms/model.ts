import { t, type UnwrapSchema } from 'elysia'

export const CmsModel = {
  getCmsBlogs202609AuthorsCursorCmsBlogsV3AuthorsCursorQuery: t.Object({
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
  getCmsBlogs202609AuthorsCursorQueryCmsBlogsV3AuthorsCursorQueryQuery: t.Object({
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
  getCmsBlogs202609PostsGetPageQuery: t.Object({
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
  postCmsBlogs202609PostsBatchReadReadQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  postCmsBlogs202609PostsBatchUpdateUpdateQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  getCmsBlogs202609PostsCursorCmsBlogsV3PostsCursorQuery: t.Object({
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
  getCmsBlogs202609PostsCursorQueryCmsBlogsV3PostsCursorQueryQuery: t.Object({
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
  getCmsBlogs202609PostsObjectIdGetByIdParams: t.Object({ objectId: t.String({ example: null }) }),
  getCmsBlogs202609PostsObjectIdGetByIdQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
    property: t.Optional(t.String({ example: null })),
  }),
  deleteCmsBlogs202609PostsObjectIdArchiveParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  deleteCmsBlogs202609PostsObjectIdArchiveQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  patchCmsBlogs202609PostsObjectIdUpdateParams: t.Object({ objectId: t.String({ example: null }) }),
  patchCmsBlogs202609PostsObjectIdUpdateQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  getCmsBlogs202609PostsObjectIdDraftGetDraftByIdParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  patchCmsBlogs202609PostsObjectIdDraftUpdateDraftParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  postCmsBlogs202609PostsObjectIdDraftPushLivePushLiveParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  postCmsBlogs202609PostsObjectIdDraftResetResetDraftParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  getCmsBlogs202609PostsObjectIdRevisionsGetPreviousVersionsParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  getCmsBlogs202609PostsObjectIdRevisionsGetPreviousVersionsQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    before: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getCmsBlogs202609PostsObjectIdRevisionsRevisionIdGetPreviousVersionParams: t.Object({
    objectId: t.String({ example: null }),
    revisionId: t.String({ example: null }),
  }),
  postCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreRestorePreviousVersionParams: t.Object({
    objectId: t.String({ example: null }),
    revisionId: t.String({ example: null }),
  }),
  postCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreToDraftRestorePreviousVersionToDraftParams:
    t.Object({
      objectId: t.String({ example: null }),
      revisionId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  getCmsBlogs202609TagsCursorCmsBlogsV3TagsCursorQuery: t.Object({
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
  getCmsBlogs202609TagsCursorQueryCmsBlogsV3TagsCursorQueryQuery: t.Object({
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
} as const

export type CmsModel = { [k in keyof typeof CmsModel]: UnwrapSchema<(typeof CmsModel)[k]> }
