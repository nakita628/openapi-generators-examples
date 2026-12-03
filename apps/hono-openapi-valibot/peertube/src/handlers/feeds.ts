import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.object({})),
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
          isLocal: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          onLocalVideo: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
              schema: resolver(v.object({})),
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
            v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8, 16, 32] }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(0),
              v.literal(1),
              v.literal(2),
              v.literal(4),
              v.literal(8),
              v.literal(16),
              v.literal(32),
            ]),
          ),
          privacyOneOf: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
            ),
            v.description(
              'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
            ),
          ),
          hasHLSFiles: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hasWebVideoFiles: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(v.object({})) },
          },
        },
        '406': { description: 'accept header unsupported' },
      },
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
            v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8, 16, 32] }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(0),
              v.literal(1),
              v.literal(2),
              v.literal(4),
              v.literal(8),
              v.literal(16),
              v.literal(32),
            ]),
          ),
        ),
        privacyOneOf: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
            ),
            v.description(
              'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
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
        hasWebVideoFiles: v.optional(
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
      v.partial(
        v.object({
          videoChannelId: v.string(),
          playlistId: v.string(),
          enclosurePreference: v.picklist(['video-only', 'audio-only']),
        }),
      ),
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
    validator('query', v.object({ videoId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
