import { t, type UnwrapSchema } from 'elysia'

export const ForumModel = {
  ForumGetCoreTopicsPagedParams: t.Object({
    categoryFilter: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    quickDate: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    sort: t.Integer({ format: 'uint8', maximum: 9007199254740991 }),
  }),
  ForumGetCoreTopicsPagedQuery: t.Object({ locales: t.Optional(t.String()) }),
  ForumGetForumTagSuggestionsQuery: t.Object({ partialtag: t.Optional(t.String()) }),
  ForumGetPostAndParentParams: t.Object({
    childPostId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ForumGetPostAndParentQuery: t.Object({ showbanned: t.Optional(t.String()) }),
  ForumGetPostAndParentAwaitingApprovalParams: t.Object({
    childPostId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ForumGetPostAndParentAwaitingApprovalQuery: t.Object({ showbanned: t.Optional(t.String()) }),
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
  ForumGetPostsThreadedPagedFromChildParams: t.Object({
    childPostId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    pageSize: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    replySize: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    rootThreadMode: t.Boolean(),
    sortMode: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  ForumGetPostsThreadedPagedFromChildQuery: t.Object({ showbanned: t.Optional(t.String()) }),
  ForumGetTopicForContentParams: t.Object({
    contentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ForumGetTopicsPagedParams: t.Object({
    categoryFilter: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    group: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    pageSize: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    quickDate: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    sort: t.Integer({ format: 'uint8', maximum: 9007199254740991 }),
  }),
  ForumGetTopicsPagedQuery: t.Object({
    locales: t.Optional(t.String()),
    tagstring: t.Optional(t.String()),
  }),
  ForumGetPollParams: t.Object({
    topicId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type ForumModel = { [k in keyof typeof ForumModel]: UnwrapSchema<(typeof ForumModel)[k]> }
