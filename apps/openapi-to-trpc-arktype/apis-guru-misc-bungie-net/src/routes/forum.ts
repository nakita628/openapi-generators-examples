import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ForumRouter = t.router({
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForumGetForumTagSuggestions: t.procedure.input(type({ 'partialtag?': 'string' })).query(() => {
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postForumRecruitSummaries: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
