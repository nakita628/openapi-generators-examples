import { t, type UnwrapSchema } from 'elysia'
import {
  ContentContentItemPublicContractSchema,
  ContentModelsContentTypeDescriptionSchema,
  ContentNewsArticleRssResponseSchema,
  SearchResultOfContentItemPublicContractSchema,
} from '../../components/schemas'

export const ContentModel = {
  ContentGetContentTypeParams: t.Object({ type: t.String() }),
  ContentGetContentTypeResponse200: t.Object({
    Response: t.Optional(ContentModelsContentTypeDescriptionSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  ContentGetContentByIdParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    locale: t.String(),
  }),
  ContentGetContentByIdQuery: t.Object({ head: t.Optional(t.Boolean()) }),
  ContentGetContentByIdResponse200: t.Object({
    Response: t.Optional(ContentContentItemPublicContractSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  ContentGetContentByTagAndTypeParams: t.Object({
    locale: t.String(),
    tag: t.String(),
    type: t.String(),
  }),
  ContentGetContentByTagAndTypeQuery: t.Object({ head: t.Optional(t.Boolean()) }),
  ContentGetContentByTagAndTypeResponse200: t.Object({
    Response: t.Optional(ContentContentItemPublicContractSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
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
  ContentSearchContentWithTextResponse200: t.Object({
    Response: t.Optional(SearchResultOfContentItemPublicContractSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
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
  ContentSearchContentByTagAndTypeResponse200: t.Object({
    Response: t.Optional(SearchResultOfContentItemPublicContractSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  ContentSearchHelpArticlesParams: t.Object({ searchtext: t.String(), size: t.String() }),
  ContentSearchHelpArticlesResponse200: t.Object({
    Response: t.Optional(t.Object({})),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  ContentRssNewsArticlesParams: t.Object({ pageToken: t.String() }),
  ContentRssNewsArticlesQuery: t.Object({
    categoryfilter: t.Optional(t.String()),
    includebody: t.Optional(t.Boolean()),
  }),
  ContentRssNewsArticlesResponse200: t.Object({
    Response: t.Optional(ContentNewsArticleRssResponseSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
} as const

export type ContentModel = {
  [k in keyof typeof ContentModel]: UnwrapSchema<(typeof ContentModel)[k]>
}
