import { t, type UnwrapSchema } from 'elysia'
import { ArticleSchema, CollectionSchema, CollectionVersionsSchema } from '../../components/schemas'

export const CollectionsModel = {
  collections_listQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 5000 })),
    page_size: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000, default: 10 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000 })),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 5000 })),
    order: t.Optional(
      t.UnionEnum(['published_date', 'modified_date', 'views', 'shares', 'cites'], {
        default: 'published_date',
      }),
    ),
    order_direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    institution: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    published_since: t.Optional(t.String()),
    modified_since: t.Optional(t.String()),
    group: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    resource_doi: t.Optional(t.String()),
    doi: t.Optional(t.String()),
    handle: t.Optional(t.String()),
  }),
  collections_listHeaders: t.Object({ 'x-cursor': t.Optional(t.String({ format: 'uuid' })) }),
  collections_listResponse200: t.Array(CollectionSchema),
  collections_searchHeaders: t.Object({ 'x-cursor': t.Optional(t.String({ format: 'uuid' })) }),
  collections_searchResponse200: t.Array(CollectionSchema),
  collection_detailsParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  collection_articlesParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  collection_articlesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 5000 })),
    page_size: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000, default: 10 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000 })),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 5000 })),
  }),
  collection_articlesResponse200: t.Array(ArticleSchema),
  collection_versionsParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  collection_versionsResponse200: t.Array(CollectionVersionsSchema),
  collection_version_detailsParams: t.Object({
    collection_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    version_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
} as const

export type CollectionsModel = {
  [k in keyof typeof CollectionsModel]: UnwrapSchema<(typeof CollectionsModel)[k]>
}
