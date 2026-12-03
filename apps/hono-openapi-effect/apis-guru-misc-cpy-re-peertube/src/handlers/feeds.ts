import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { VideoCommentsForXMLSchema, VideosForXMLSchema } from '../components'

export const feedsHandler = new Hono()
  .get(
    '/feeds/subscriptions.:format',
    describeRoute({
      operationId: 'getSyndicatedSubscriptionVideos',
      responses: {
        '204': {
          content: {
            'application/atom+xml': {
              schema: resolver(Schema.toStandardSchemaV1(VideosForXMLSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
            'application/rss+xml': {
              schema: resolver(Schema.toStandardSchemaV1(VideosForXMLSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(VideosForXMLSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(VideosForXMLSchema)) },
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
              .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4, 8]))),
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
              .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
              .annotate({
                description:
                  'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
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
          hasWebtorrentFiles: Schema.optionalKey(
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
              schema: resolver(Schema.toStandardSchemaV1(VideoCommentsForXMLSchema)),
            },
            'application/json': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.json?filter=local',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
            'application/rss+xml': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.rss?filter=local',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(VideoCommentsForXMLSchema)),
            },
            'application/xml': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.xml?filter=local',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(VideoCommentsForXMLSchema)),
            },
            'text/xml': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.xml?filter=local',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(VideoCommentsForXMLSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(VideosForXMLSchema)),
            },
            'application/json': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/videos.json?filter=local',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
            'application/rss+xml': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/videos.rss?filter=local',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(VideosForXMLSchema)),
            },
            'application/xml': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/videos.xml?filter=local',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(VideosForXMLSchema)),
            },
            'text/xml': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/videos.xml?filter=local',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(VideosForXMLSchema)),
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
              .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4, 8]))),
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
              .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4])))
              .annotate({
                description:
                  'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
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
          hasWebtorrentFiles: Schema.optionalKey(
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
