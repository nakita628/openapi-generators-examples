import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(type({})),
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
      type({ format: "'xml' | 'rss' | 'rss2' | 'atom' | 'atom1' | 'json' | 'json1'" }),
    ),
    validator(
      'query',
      type({
        'videoId?': 'string',
        'accountId?': 'string',
        'accountName?': 'string',
        'videoChannelId?': 'string',
        'videoChannelName?': 'string',
        'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'onLocalVideo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
              schema: resolver(type({})),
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
      type({ format: "'xml' | 'rss' | 'rss2' | 'atom' | 'atom1' | 'json' | 'json1'" }),
    ),
    validator(
      'query',
      type({
        'accountId?': 'string',
        'accountName?': 'string',
        'videoChannelId?': 'string',
        'videoChannelName?': 'string',
        'sort?': 'string',
        'nsfw?': "'true' | 'false'",
        'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4 | 8 | 16 | 32'),
        'privacyOneOf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4 | 5')
          .describe(
            'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          ),
        'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasWebVideoFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
            'application/json': { schema: resolver(type({})) },
          },
        },
        '406': { description: 'accept header unsupported' },
      },
    }),
    validator(
      'param',
      type({ format: "'xml' | 'rss' | 'rss2' | 'atom' | 'atom1' | 'json' | 'json1'" }),
    ),
    validator(
      'query',
      type({
        accountId: 'string',
        token: 'string',
        'sort?': 'string',
        'nsfw?': "'true' | 'false'",
        'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 4 | 8 | 16 | 32'),
        'privacyOneOf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4 | 5')
          .describe(
            'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
          ),
        'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasWebVideoFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        'videoChannelId?': 'string',
        'playlistId?': 'string',
        'enclosurePreference?': "'video-only' | 'audio-only'",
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
    validator('query', type({ videoId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
