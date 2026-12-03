import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VideoPrivacySetSchema } from '../components'

const t = initTRPC.create()

export const feedsRouter = t.router({
  getFeedsSubscriptionsFormat: t.procedure
    .input(
      type({
        format: "'xml' | 'rss' | 'rss2' | 'atom' | 'atom1' | 'json' | 'json1'",
        accountId: 'string',
        token: 'string',
        'sort?': 'string',
        'nsfw?': "'true' | 'false'",
        'isLocal?': 'boolean',
        'include?': '0 | 1 | 2 | 4 | 8',
        'privacyOneOf?': VideoPrivacySetSchema,
        'hasHLSFiles?': 'boolean',
        'hasWebtorrentFiles?': 'boolean',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsVideoCommentsFormat: t.procedure
    .input(
      type({
        format: "'xml' | 'rss' | 'rss2' | 'atom' | 'atom1' | 'json' | 'json1'",
        'videoId?': 'string',
        'accountId?': 'string',
        'accountName?': 'string',
        'videoChannelId?': 'string',
        'videoChannelName?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsVideosFormat: t.procedure
    .input(
      type({
        format: "'xml' | 'rss' | 'rss2' | 'atom' | 'atom1' | 'json' | 'json1'",
        'accountId?': 'string',
        'accountName?': 'string',
        'videoChannelId?': 'string',
        'videoChannelName?': 'string',
        'sort?': 'string',
        'nsfw?': "'true' | 'false'",
        'isLocal?': 'boolean',
        'include?': '0 | 1 | 2 | 4 | 8',
        'privacyOneOf?': VideoPrivacySetSchema,
        'hasHLSFiles?': 'boolean',
        'hasWebtorrentFiles?': 'boolean',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
