import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PodcastChaptersSchema, VideoPrivacySetSchema } from '../components'

const t = initTRPC.create()

export const feedsRouter = t.router({
  getFeedsVideoCommentsFormat: t.procedure
    .input(
      type({
        format: "'xml' | 'rss' | 'rss2' | 'atom' | 'atom1' | 'json' | 'json1'",
        'videoId?': 'string',
        'accountId?': 'string',
        'accountName?': 'string',
        'videoChannelId?': 'string',
        'videoChannelName?': 'string',
        'isLocal?': 'boolean',
        'onLocalVideo?': 'boolean',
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
        'include?': '0 | 1 | 2 | 4 | 8 | 16 | 32',
        'privacyOneOf?': VideoPrivacySetSchema,
        'hasHLSFiles?': 'boolean',
        'hasWebVideoFiles?': 'boolean',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsSubscriptionsFormat: t.procedure
    .input(
      type({
        format: "'xml' | 'rss' | 'rss2' | 'atom' | 'atom1' | 'json' | 'json1'",
        accountId: 'string',
        token: 'string',
        'sort?': 'string',
        'nsfw?': "'true' | 'false'",
        'isLocal?': 'boolean',
        'include?': '0 | 1 | 2 | 4 | 8 | 16 | 32',
        'privacyOneOf?': VideoPrivacySetSchema,
        'hasHLSFiles?': 'boolean',
        'hasWebVideoFiles?': 'boolean',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsPodcastVideosXml: t.procedure
    .input(
      type({
        'videoChannelId?': 'string',
        'playlistId?': 'string',
        'enclosurePreference?': "'video-only' | 'audio-only'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsPodcastVideoChaptersJson: t.procedure
    .input(type({ videoId: 'string' }))
    .output(PodcastChaptersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
