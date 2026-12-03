import { t, type UnwrapSchema } from 'elysia'

export const ContentModel = {
  ContentGetContentByIdParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    locale: t.String(),
  }),
  ContentGetContentByIdQuery: t.Object({ head: t.Optional(t.Boolean()) }),
  ContentGetContentByTagAndTypeParams: t.Object({
    locale: t.String(),
    tag: t.String(),
    type: t.String(),
  }),
  ContentGetContentByTagAndTypeQuery: t.Object({ head: t.Optional(t.Boolean()) }),
  ContentGetContentTypeParams: t.Object({ type: t.String() }),
  ContentRssNewsArticlesParams: t.Object({ pageToken: t.String() }),
  ContentRssNewsArticlesQuery: t.Object({
    categoryfilter: t.Optional(t.String()),
    includebody: t.Optional(t.Boolean()),
  }),
  ContentSearchContentWithTextParams: t.Object({ locale: t.String() }),
  ContentSearchContentWithTextQuery: t.Object({
    ctype: t.Optional(t.String()),
    currentpage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    head: t.Optional(t.Boolean()),
    searchtext: t.Optional(t.String()),
    source: t.Optional(t.String()),
    tag: t.Optional(t.String()),
  }),
  ContentSearchContentByTagAndTypeParams: t.Object({
    locale: t.String(),
    tag: t.String(),
    type: t.String(),
  }),
  ContentSearchContentByTagAndTypeQuery: t.Object({
    currentpage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    head: t.Optional(t.Boolean()),
    itemsperpage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  ContentSearchHelpArticlesParams: t.Object({ searchtext: t.String(), size: t.String() }),
} as const

export type ContentModel = {
  [k in keyof typeof ContentModel]: UnwrapSchema<(typeof ContentModel)[k]>
}
