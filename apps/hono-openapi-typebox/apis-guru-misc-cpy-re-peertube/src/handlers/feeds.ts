import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { VideoCommentsForXMLSchema, VideoPrivacySetSchema, VideosForXMLSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const feedsHandler = new Hono()
  .get(
    '/feeds/subscriptions.:format',
    describeRoute({
      operationId: 'getSyndicatedSubscriptionVideos',
      responses: {
        '204': {
          content: {
            'application/atom+xml': { schema: resolver(toStandardSchemaV1(VideosForXMLSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
            'application/rss+xml': { schema: resolver(toStandardSchemaV1(VideosForXMLSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(VideosForXMLSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(VideosForXMLSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          format: Type.Union([
            Type.Literal('xml'),
            Type.Literal('rss'),
            Type.Literal('rss2'),
            Type.Literal('atom'),
            Type.Literal('atom1'),
            Type.Literal('json'),
            Type.Literal('json1'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.String(),
          token: Type.String(),
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
          nsfw: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          isLocal: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include: Type.Optional(
            Type.Union([
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(2),
              Type.Literal(4),
              Type.Literal(8),
            ]),
          ),
          privacyOneOf: Type.Optional(VideoPrivacySetSchema),
          hasHLSFiles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          hasWebtorrentFiles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
              schema: resolver(toStandardSchemaV1(VideoCommentsForXMLSchema)),
            },
            'application/json': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.json?filter=local',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
            'application/rss+xml': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.rss?filter=local',
                },
              },
              schema: resolver(toStandardSchemaV1(VideoCommentsForXMLSchema)),
            },
            'application/xml': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.xml?filter=local',
                },
              },
              schema: resolver(toStandardSchemaV1(VideoCommentsForXMLSchema)),
            },
            'text/xml': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.xml?filter=local',
                },
              },
              schema: resolver(toStandardSchemaV1(VideoCommentsForXMLSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          format: Type.Union([
            Type.Literal('xml'),
            Type.Literal('rss'),
            Type.Literal('rss2'),
            Type.Literal('atom'),
            Type.Literal('atom1'),
            Type.Literal('json'),
            Type.Literal('json1'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          videoId: Type.Optional(Type.String()),
          accountId: Type.Optional(Type.String()),
          accountName: Type.Optional(Type.String()),
          videoChannelId: Type.Optional(Type.String()),
          videoChannelName: Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(VideosForXMLSchema)),
            },
            'application/json': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/videos.json?filter=local',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
            'application/rss+xml': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/videos.rss?filter=local',
                },
              },
              schema: resolver(toStandardSchemaV1(VideosForXMLSchema)),
            },
            'application/xml': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/videos.xml?filter=local',
                },
              },
              schema: resolver(toStandardSchemaV1(VideosForXMLSchema)),
            },
            'text/xml': {
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/videos.xml?filter=local',
                },
              },
              schema: resolver(toStandardSchemaV1(VideosForXMLSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          format: Type.Union([
            Type.Literal('xml'),
            Type.Literal('rss'),
            Type.Literal('rss2'),
            Type.Literal('atom'),
            Type.Literal('atom1'),
            Type.Literal('json'),
            Type.Literal('json1'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.Optional(Type.String()),
          accountName: Type.Optional(Type.String()),
          videoChannelId: Type.Optional(Type.String()),
          videoChannelName: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String({ examples: ['-createdAt'] })),
          nsfw: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          isLocal: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include: Type.Optional(
            Type.Union([
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(2),
              Type.Literal(4),
              Type.Literal(8),
            ]),
          ),
          privacyOneOf: Type.Optional(VideoPrivacySetSchema),
          hasHLSFiles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          hasWebtorrentFiles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
