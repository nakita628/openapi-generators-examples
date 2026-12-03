import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(v.object({})) },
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
      v.object({ format: v.picklist(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']) }),
    ),
    validator(
      'query',
      v.object({
        accountId: v.string(),
        token: v.string(),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
        nsfw: v.optional(v.picklist(['true', 'false'])),
        isLocal: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
          ),
        ),
        privacyOneOf: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
            ),
            v.description(
              'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
            ),
          ),
        ),
        hasHLSFiles: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        hasWebtorrentFiles: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
              schema: resolver(v.object({})),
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
      v.object({ format: v.picklist(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          videoId: v.string(),
          accountId: v.string(),
          accountName: v.string(),
          videoChannelId: v.string(),
          videoChannelName: v.string(),
        }),
      ),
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
              schema: resolver(v.object({})),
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
      v.object({ format: v.picklist(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          accountId: v.string(),
          accountName: v.string(),
          videoChannelId: v.string(),
          videoChannelName: v.string(),
          sort: v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] })),
          nsfw: v.picklist(['true', 'false']),
          isLocal: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
          ),
          privacyOneOf: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
            ),
            v.description(
              'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
            ),
          ),
          hasHLSFiles: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hasWebtorrentFiles: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
