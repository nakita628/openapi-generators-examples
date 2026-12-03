import { t, type UnwrapSchema } from 'elysia'

export const CmsModel = {
  getCmsBlogs202609AuthorsGetPageQuery: t.Object({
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
  postCmsBlogs202609AuthorsBatchReadReadBatchQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  postCmsBlogs202609AuthorsBatchUpdateUpdateBatchQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  getCmsBlogs202609AuthorsObjectIdGetByIdParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  getCmsBlogs202609AuthorsObjectIdGetByIdQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
    property: t.Optional(t.String({ example: null })),
  }),
  deleteCmsBlogs202609AuthorsObjectIdArchiveParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  deleteCmsBlogs202609AuthorsObjectIdArchiveQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  patchCmsBlogs202609AuthorsObjectIdUpdateParams: t.Object({
    objectId: t.String({ example: null }),
  }),
  patchCmsBlogs202609AuthorsObjectIdUpdateQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
} as const

export type CmsModel = { [k in keyof typeof CmsModel]: UnwrapSchema<(typeof CmsModel)[k]> }
