import { t, type UnwrapSchema } from 'elysia'
import {
  ArticleSchema,
  ArticleVersionsSchema,
  ArticleWithProjectSchema,
  PublicFileSchema,
} from '../../components/schemas'

export const ArticlesModel = {
  articles_listQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 5000 })),
    page_size: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000, default: 10 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000 })),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 5000 })),
    order: t.Optional(
      t.UnionEnum(['published_date', 'modified_date', 'views', 'shares', 'downloads', 'cites'], {
        default: 'published_date',
      }),
    ),
    order_direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    institution: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    published_since: t.Optional(t.String()),
    modified_since: t.Optional(t.String()),
    group: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    resource_doi: t.Optional(t.String()),
    item_type: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    doi: t.Optional(t.String()),
    handle: t.Optional(t.String()),
  }),
  articles_listHeaders: t.Object({ 'x-cursor': t.Optional(t.String({ format: 'uuid' })) }),
  articles_listResponse200: t.Array(ArticleSchema),
  articles_searchHeaders: t.Object({ 'x-cursor': t.Optional(t.String({ format: 'uuid' })) }),
  articles_searchResponse200: t.Array(ArticleWithProjectSchema),
  article_detailsParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  article_filesParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  article_filesResponse200: t.Array(PublicFileSchema),
  article_file_detailsParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    file_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  article_versionsParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  article_versionsResponse200: t.Array(ArticleVersionsSchema),
  article_version_detailsParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    v_number: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  article_version_confidentialityParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    v_number: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  article_version_embargoParams: t.Object({
    article_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    v_number: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
} as const

export type ArticlesModel = {
  [k in keyof typeof ArticlesModel]: UnwrapSchema<(typeof ArticlesModel)[k]>
}
