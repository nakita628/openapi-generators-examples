import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ForumForumRecruitmentDetailSchema,
  ForumPostSearchResponseSchema,
  TagsModelsContractsTagResponseSchema,
} from '../components'

const t = initTRPC.create()

export const ForumRouter = t.router({
  getForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilter: t.procedure
    .input(
      type({
        categoryFilter: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        group: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'locales?': 'string',
        page: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        pageSize: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        quickDate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        sort: 'number.integer',
        'tagstring?': 'string',
      }),
    )
    .output(
      type({
        'Response?': ForumPostSearchResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForumGetCoreTopicsPagedPageSortQuickDateCategoryFilter: t.procedure
    .input(
      type({
        categoryFilter: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'locales?': 'string',
        page: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        quickDate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        sort: 'number.integer',
      }),
    )
    .output(
      type({
        'Response?': ForumPostSearchResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortMode:
    t.procedure
      .input(
        type({
          getParentPost: 'boolean',
          page: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          pageSize: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          parentPostId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          replySize: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          rootThreadMode: 'boolean',
          'showbanned?': 'string',
          sortMode: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .output(
        type({
          'Response?': ForumPostSearchResponseSchema,
          'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'ErrorStatus?': 'string',
          'Message?': 'string',
          'MessageData?': type({ '[string]': 'string' }),
          'DetailedErrorTrace?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortMode:
    t.procedure
      .input(
        type({
          childPostId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          page: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          pageSize: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          replySize: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          rootThreadMode: 'boolean',
          'showbanned?': 'string',
          sortMode: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .output(
        type({
          'Response?': ForumPostSearchResponseSchema,
          'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'ErrorStatus?': 'string',
          'Message?': 'string',
          'MessageData?': type({ '[string]': 'string' }),
          'DetailedErrorTrace?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getForumGetPostAndParentChildPostId: t.procedure
    .input(
      type({
        childPostId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'showbanned?': 'string',
      }),
    )
    .output(
      type({
        'Response?': ForumPostSearchResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForumGetPostAndParentAwaitingApprovalChildPostId: t.procedure
    .input(
      type({
        childPostId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'showbanned?': 'string',
      }),
    )
    .output(
      type({
        'Response?': ForumPostSearchResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForumGetTopicForContentContentId: t.procedure
    .input(
      type({
        contentId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'Response?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForumGetForumTagSuggestions: t.procedure
    .input(type({ 'partialtag?': 'string' }))
    .output(
      type({
        'Response?': type(TagsModelsContractsTagResponseSchema).array(),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForumPollTopicId: t.procedure
    .input(
      type({
        topicId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'Response?': ForumPostSearchResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postForumRecruitSummaries: t.procedure
    .input(
      type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).array(),
    )
    .output(
      type({
        'Response?': type(ForumForumRecruitmentDetailSchema).array(),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
