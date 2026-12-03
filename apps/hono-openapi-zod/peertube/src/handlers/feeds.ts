import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PodcastChaptersSchema, VideoCommentsForXMLSchema, VideosForXMLSchema } from '../components'

export const feedsHandler = new Hono()
  .get(
    '/feeds/video-comments.:format',
    describeRoute({
      tags: ['Video Feeds'],
      summary: 'Comments on videos feeds',
      operationId: 'getSyndicatedComments',
      responses: {
        '200': {
          description: 'successful operation',
          headers: { 'Cache-Control': { schema: { type: 'string', default: 'max-age=900' } } },
          content: {
            'application/xml': {
              schema: resolver(VideoCommentsForXMLSchema),
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.xml?scope=local',
                },
              },
            },
            'application/rss+xml': {
              schema: resolver(VideoCommentsForXMLSchema),
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.rss?scope=local',
                },
              },
            },
            'text/xml': {
              schema: resolver(VideoCommentsForXMLSchema),
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.xml?scope=local',
                },
              },
            },
            'application/atom+xml': {
              schema: resolver(VideoCommentsForXMLSchema),
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.atom?scope=local',
                },
              },
            },
            'application/json': {
              schema: resolver(z.object({})),
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.json?scope=local',
                },
              },
            },
          },
        },
        '400': {
          'x-summary': 'field inconsistencies',
          description: 'Arises when:\n  - videoId filter is mixed with a channel filter\n',
        },
        '404': { description: 'video, video channel or account not found' },
        '406': { description: 'accept header unsupported' },
      },
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']) }),
    ),
    validator(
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
    describeRoute({
      tags: ['Video Feeds'],
      summary: 'Common videos feeds',
      operationId: 'getSyndicatedVideos',
      responses: {
        '200': {
          description: 'successful operation',
          headers: { 'Cache-Control': { schema: { type: 'string', default: 'max-age=900' } } },
          content: {
            'application/xml': {
              schema: resolver(VideosForXMLSchema),
              examples: {
                nightly: { externalValue: 'https://peertube2.cpy.re/feeds/videos.xml?scope=local' },
              },
            },
            'application/rss+xml': {
              schema: resolver(VideosForXMLSchema),
              examples: {
                nightly: { externalValue: 'https://peertube2.cpy.re/feeds/videos.rss?scope=local' },
              },
            },
            'text/xml': {
              schema: resolver(VideosForXMLSchema),
              examples: {
                nightly: { externalValue: 'https://peertube2.cpy.re/feeds/videos.xml?scope=local' },
              },
            },
            'application/atom+xml': {
              schema: resolver(VideosForXMLSchema),
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/videos.atom?scope=local',
                },
              },
            },
            'application/json': {
              schema: resolver(z.object({})),
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/videos.json?scope=local',
                },
              },
            },
          },
        },
        '404': { description: 'video channel or account not found' },
        '406': { description: 'accept header unsupported' },
      },
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']) }),
    ),
    validator(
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
    describeRoute({
      tags: ['Video Feeds'],
      summary: 'Videos of subscriptions feeds',
      operationId: 'getSyndicatedSubscriptionVideos',
      responses: {
        '200': {
          description: 'successful operation',
          headers: { 'Cache-Control': { schema: { type: 'string', default: 'max-age=900' } } },
          content: {
            'application/xml': { schema: resolver(VideosForXMLSchema) },
            'application/rss+xml': { schema: resolver(VideosForXMLSchema) },
            'text/xml': { schema: resolver(VideosForXMLSchema) },
            'application/atom+xml': { schema: resolver(VideosForXMLSchema) },
            'application/json': { schema: resolver(z.object({})) },
          },
        },
        '406': { description: 'accept header unsupported' },
      },
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']) }),
    ),
    validator(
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
    describeRoute({
      tags: ['Video Feeds'],
      summary: 'Videos podcast feed',
      operationId: 'getVideosPodcastFeed',
      responses: {
        '200': {
          description: 'successful operation',
          headers: { 'Cache-Control': { schema: { type: 'string', default: 'max-age=900' } } },
        },
        '404': { description: 'video channel or playlist not found' },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['Video Feeds'],
      summary: 'Video chapters of podcast feeds',
      description:
        '**PeerTube >= 9.0** Chapters of a video in the Podcasting 2.0 JSON format, referenced by the `podcast:chapters` tag of podcast feed items.\nSee https://podcasting2.org/docs/podcast-namespace/tags/chapters\n',
      operationId: 'getVideoPodcastChapters',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json+chapters': { schema: resolver(PodcastChaptersSchema) },
            'application/json': { schema: resolver(PodcastChaptersSchema) },
          },
        },
        '404': { description: 'video not found' },
        '406': { description: 'accept header unsupported' },
      },
    }),
    validator('query', z.object({ videoId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
