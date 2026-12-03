import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            'application/json': { schema: resolver(type({})) },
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
          .to('0 | 1 | 2 | 4 | 8'),
        'privacyOneOf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4')
          .describe(
            'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          ),
        'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasWebtorrentFiles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
              schema: resolver(type({})),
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
              schema: resolver(type({})),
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
          .to('0 | 1 | 2 | 4 | 8'),
        'privacyOneOf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4')
          .describe(
            'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          ),
        'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasWebtorrentFiles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
