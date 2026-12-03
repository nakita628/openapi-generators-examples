import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { VideoCommentsForXMLSchema, VideosForXMLSchema } from '../components'

export const feedsHandler = new Hono()
  .get(
    '/feeds/subscriptions.:format',
    describeRoute({
      operationId: 'getSyndicatedSubscriptionVideos',
      responses: {
        '204': {
          content: {
            'application/atom+xml': { schema: resolver(VideosForXMLSchema) },
            'application/json': { schema: resolver(z.object({})) },
            'application/rss+xml': { schema: resolver(VideosForXMLSchema) },
            'application/xml': { schema: resolver(VideosForXMLSchema) },
            'text/xml': { schema: resolver(VideosForXMLSchema) },
          },
          description: 'successful operation',
          headers: { 'Cache-Control': { schema: { default: 'max-age=900', type: 'string' } } },
        },
        '406': { description: 'accept header unsupported' },
      },
      summary: 'List videos of subscriptions tied to a token',
      tags: ['Video Feeds'],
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
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)]),
          )
          .exactOptional(),
        privacyOneOf: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          )
          .meta({
            description:
              'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          })
          .exactOptional(),
        hasHLSFiles: z.stringbool().exactOptional(),
        hasWebtorrentFiles: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feeds/video-comments.:format',
    describeRoute({
      operationId: 'getSyndicatedComments',
      responses: {
        '204': {
          content: {
            'application/atom+xml': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.atom?filter=local',
                },
              },
              schema: resolver(VideoCommentsForXMLSchema),
            },
            'application/json': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.json?filter=local',
                },
              },
              schema: resolver(z.object({})),
            },
            'application/rss+xml': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.rss?filter=local',
                },
              },
              schema: resolver(VideoCommentsForXMLSchema),
            },
            'application/xml': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.xml?filter=local',
                },
              },
              schema: resolver(VideoCommentsForXMLSchema),
            },
            'text/xml': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.xml?filter=local',
                },
              },
              schema: resolver(VideoCommentsForXMLSchema),
            },
          },
          description: 'successful operation',
          headers: { 'Cache-Control': { schema: { default: 'max-age=900', type: 'string' } } },
        },
        '400': {
          description: 'Arises when:\n  - videoId filter is mixed with a channel filter\n',
          'x-summary': 'field inconsistencies',
        },
        '404': { description: 'video, video channel or account not found' },
        '406': { description: 'accept header unsupported' },
      },
      summary: 'List comments on videos',
      tags: ['Video Feeds'],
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feeds/videos.:format',
    describeRoute({
      operationId: 'getSyndicatedVideos',
      responses: {
        '204': {
          content: {
            'application/atom+xml': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/videos.atom?filter=local',
                },
              },
              schema: resolver(VideosForXMLSchema),
            },
            'application/json': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/videos.json?filter=local',
                },
              },
              schema: resolver(z.object({})),
            },
            'application/rss+xml': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/videos.rss?filter=local',
                },
              },
              schema: resolver(VideosForXMLSchema),
            },
            'application/xml': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/videos.xml?filter=local',
                },
              },
              schema: resolver(VideosForXMLSchema),
            },
            'text/xml': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/videos.xml?filter=local',
                },
              },
              schema: resolver(VideosForXMLSchema),
            },
          },
          description: 'successful operation',
          headers: { 'Cache-Control': { schema: { default: 'max-age=900', type: 'string' } } },
        },
        '404': { description: 'video channel or account not found' },
        '406': { description: 'accept header unsupported' },
      },
      summary: 'List videos',
      tags: ['Video Feeds'],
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
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)]),
          )
          .exactOptional(),
        privacyOneOf: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          )
          .meta({
            description:
              'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          })
          .exactOptional(),
        hasHLSFiles: z.stringbool().exactOptional(),
        hasWebtorrentFiles: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
