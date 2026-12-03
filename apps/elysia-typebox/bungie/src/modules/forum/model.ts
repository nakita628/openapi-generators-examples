import { t, type UnwrapSchema } from 'elysia'
import {
  ForumForumRecruitmentDetailSchema,
  ForumPostSearchResponseSchema,
  TagsModelsContractsTagResponseSchema,
} from '../../components/schemas'

export const ForumModel = {
  ForumGetTopicsPagedParams: t.Object({
    categoryFilter: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    group: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    pageSize: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    quickDate: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    sort: t.Integer({ format: 'byte', maximum: 9007199254740991 }),
  }),
  ForumGetTopicsPagedQuery: t.Object({
    locales: t.Optional(t.String()),
    tagstring: t.Optional(t.String()),
  }),
  ForumGetTopicsPagedResponse200: t.Object({
    Response: t.Optional(ForumPostSearchResponseSchema),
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
  ForumGetCoreTopicsPagedParams: t.Object({
    categoryFilter: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    quickDate: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    sort: t.Integer({ format: 'byte', maximum: 9007199254740991 }),
  }),
  ForumGetCoreTopicsPagedQuery: t.Object({ locales: t.Optional(t.String()) }),
  ForumGetCoreTopicsPagedResponse200: t.Object({
    Response: t.Optional(ForumPostSearchResponseSchema),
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
  ForumGetPostsThreadedPagedParams: t.Object({
    getParentPost: t.Boolean(),
    page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    pageSize: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    parentPostId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    replySize: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    rootThreadMode: t.Boolean(),
    sortMode: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ForumGetPostsThreadedPagedQuery: t.Object({ showbanned: t.Optional(t.String()) }),
  ForumGetPostsThreadedPagedResponse200: t.Object({
    Response: t.Optional(ForumPostSearchResponseSchema),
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
  ForumGetPostsThreadedPagedFromChildParams: t.Object({
    childPostId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    pageSize: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    replySize: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    rootThreadMode: t.Boolean(),
    sortMode: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ForumGetPostsThreadedPagedFromChildQuery: t.Object({ showbanned: t.Optional(t.String()) }),
  ForumGetPostsThreadedPagedFromChildResponse200: t.Object({
    Response: t.Optional(ForumPostSearchResponseSchema),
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
  ForumGetPostAndParentParams: t.Object({
    childPostId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ForumGetPostAndParentQuery: t.Object({ showbanned: t.Optional(t.String()) }),
  ForumGetPostAndParentResponse200: t.Object({
    Response: t.Optional(ForumPostSearchResponseSchema),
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
  ForumGetPostAndParentAwaitingApprovalParams: t.Object({
    childPostId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ForumGetPostAndParentAwaitingApprovalQuery: t.Object({ showbanned: t.Optional(t.String()) }),
  ForumGetPostAndParentAwaitingApprovalResponse200: t.Object({
    Response: t.Optional(ForumPostSearchResponseSchema),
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
  ForumGetTopicForContentParams: t.Object({
    contentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ForumGetTopicForContentResponse200: t.Object({
    Response: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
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
  ForumGetForumTagSuggestionsQuery: t.Object({ partialtag: t.Optional(t.String()) }),
  ForumGetForumTagSuggestionsResponse200: t.Object({
    Response: t.Optional(t.Array(TagsModelsContractsTagResponseSchema)),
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
  ForumGetPollParams: t.Object({
    topicId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ForumGetPollResponse200: t.Object({
    Response: t.Optional(ForumPostSearchResponseSchema),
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
  ForumGetRecruitmentThreadSummariesBody: t.Array(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  ForumGetRecruitmentThreadSummariesResponse200: t.Object({
    Response: t.Optional(t.Array(ForumForumRecruitmentDetailSchema)),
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

export type ForumModel = { [k in keyof typeof ForumModel]: UnwrapSchema<(typeof ForumModel)[k]> }
