import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FeedIdSchema, FeedSchema } from '../components'

const t = initTRPC.create()

export const feedsRouter = t.router({
  getFeeds: t.procedure.output(type({ feeds: type(FeedSchema).array() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFeeds: t.procedure
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        url: type('string.url').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
        enabled: 'boolean',
        'importTags?': 'boolean',
      }),
    )
    .output(FeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsFeedId: t.procedure
    .input(type({ feedId: FeedIdSchema }))
    .output(FeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFeedsFeedId: t.procedure.input(type({ feedId: FeedIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchFeedsFeedId: t.procedure
    .input(
      type({
        feedId: FeedIdSchema,
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'url?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
        'enabled?': 'boolean',
        'importTags?': 'boolean',
      }),
    )
    .output(FeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsFeedIdFetch: t.procedure.input(type({ feedId: FeedIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
