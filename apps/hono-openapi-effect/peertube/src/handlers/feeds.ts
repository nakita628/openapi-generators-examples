import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(VideoCommentsForXMLSchema)),
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.xml?scope=local',
                },
              },
            },
            'application/rss+xml': {
              schema: resolver(Schema.toStandardSchemaV1(VideoCommentsForXMLSchema)),
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.rss?scope=local',
                },
              },
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(VideoCommentsForXMLSchema)),
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.xml?scope=local',
                },
              },
            },
            'application/atom+xml': {
              schema: resolver(Schema.toStandardSchemaV1(VideoCommentsForXMLSchema)),
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.atom?scope=local',
                },
              },
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoId: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
          accountName: Schema.optionalKey(Schema.String),
          videoChannelId: Schema.optionalKey(Schema.String),
          videoChannelName: Schema.optionalKey(Schema.String),
          isLocal: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          onLocalVideo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
              schema: resolver(Schema.toStandardSchemaV1(VideosForXMLSchema)),
              examples: {
                nightly: { externalValue: 'https://peertube2.cpy.re/feeds/videos.xml?scope=local' },
              },
            },
            'application/rss+xml': {
              schema: resolver(Schema.toStandardSchemaV1(VideosForXMLSchema)),
              examples: {
                nightly: { externalValue: 'https://peertube2.cpy.re/feeds/videos.rss?scope=local' },
              },
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(VideosForXMLSchema)),
              examples: {
                nightly: { externalValue: 'https://peertube2.cpy.re/feeds/videos.xml?scope=local' },
              },
            },
            'application/atom+xml': {
              schema: resolver(Schema.toStandardSchemaV1(VideosForXMLSchema)),
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/videos.atom?scope=local',
                },
              },
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(Schema.String),
          accountName: Schema.optionalKey(Schema.String),
          videoChannelId: Schema.optionalKey(Schema.String),
          videoChannelName: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          isLocal: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4, 8, 16, 32]))),
          ),
          privacyOneOf: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5])))
              .annotate({
                description:
                  'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
              }),
          ),
          hasHLSFiles: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hasWebVideoFiles: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(VideosForXMLSchema)) },
            'application/rss+xml': {
              schema: resolver(Schema.toStandardSchemaV1(VideosForXMLSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(VideosForXMLSchema)) },
            'application/atom+xml': {
              schema: resolver(Schema.toStandardSchemaV1(VideosForXMLSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
        '406': { description: 'accept header unsupported' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          token: Schema.String,
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          isLocal: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4, 8, 16, 32]))),
          ),
          privacyOneOf: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5])))
              .annotate({
                description:
                  'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
              }),
          ),
          hasHLSFiles: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hasWebVideoFiles: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoChannelId: Schema.optionalKey(Schema.String),
          playlistId: Schema.optionalKey(Schema.String),
          enclosurePreference: Schema.optionalKey(Schema.Literals(['video-only', 'audio-only'])),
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
            'application/json+chapters': {
              schema: resolver(Schema.toStandardSchemaV1(PodcastChaptersSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PodcastChaptersSchema)),
            },
          },
        },
        '404': { description: 'video not found' },
        '406': { description: 'accept header unsupported' },
      },
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
