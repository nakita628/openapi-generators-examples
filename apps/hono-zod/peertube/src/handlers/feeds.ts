import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const feedsHandler = new Hono()
  .get(
    '/feeds/video-comments.:format',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']) }),
    ),
    sValidator(
      'query',
      z.object({
        videoId: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
        accountName: z.string().exactOptional(),
        videoChannelId: z.string().exactOptional(),
        videoChannelName: z.string().exactOptional(),
        isLocal: z.stringbool().exactOptional(),
        onLocalVideo: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feeds/videos.:format',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']) }),
    ),
    sValidator(
      'query',
      z.object({
        accountId: z.string().exactOptional(),
        accountName: z.string().exactOptional(),
        videoChannelId: z.string().exactOptional(),
        videoChannelName: z.string().exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        isLocal: z.stringbool().exactOptional(),
        include: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(2),
              z.literal(4),
              z.literal(8),
              z.literal(16),
              z.literal(32),
            ]),
          )
          .exactOptional(),
        privacyOneOf: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
          )
          .meta({
            description:
              'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          })
          .exactOptional(),
        hasHLSFiles: z.stringbool().exactOptional(),
        hasWebVideoFiles: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feeds/subscriptions.:format',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']) }),
    ),
    sValidator(
      'query',
      z.object({
        accountId: z.string(),
        token: z.string(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        isLocal: z.stringbool().exactOptional(),
        include: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(2),
              z.literal(4),
              z.literal(8),
              z.literal(16),
              z.literal(32),
            ]),
          )
          .exactOptional(),
        privacyOneOf: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
          )
          .meta({
            description:
              'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          })
          .exactOptional(),
        hasHLSFiles: z.stringbool().exactOptional(),
        hasWebVideoFiles: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feeds/podcast/videos.xml',
    sValidator(
      'query',
      z.object({
        videoChannelId: z.string().exactOptional(),
        playlistId: z.string().exactOptional(),
        enclosurePreference: z.enum(['video-only', 'audio-only']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feeds/podcast/video-chapters.json',
    sValidator('query', z.object({ videoId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
