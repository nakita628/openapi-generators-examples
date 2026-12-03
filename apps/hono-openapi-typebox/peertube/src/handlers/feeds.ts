import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  VideoPrivacySetSchema,
  PodcastChaptersSchema,
  VideoCommentsForXMLSchema,
  VideosForXMLSchema,
} from '../components'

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
              schema: resolver(toStandardSchemaV1(VideoCommentsForXMLSchema)),
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.xml?scope=local',
                },
              },
            },
            'application/rss+xml': {
              schema: resolver(toStandardSchemaV1(VideoCommentsForXMLSchema)),
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.rss?scope=local',
                },
              },
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(VideoCommentsForXMLSchema)),
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.xml?scope=local',
                },
              },
            },
            'application/atom+xml': {
              schema: resolver(toStandardSchemaV1(VideoCommentsForXMLSchema)),
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/video-comments.atom?scope=local',
                },
              },
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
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
          onLocalVideo: Type.Optional(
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
              schema: resolver(toStandardSchemaV1(VideosForXMLSchema)),
              examples: {
                nightly: { externalValue: 'https://peertube2.cpy.re/feeds/videos.xml?scope=local' },
              },
            },
            'application/rss+xml': {
              schema: resolver(toStandardSchemaV1(VideosForXMLSchema)),
              examples: {
                nightly: { externalValue: 'https://peertube2.cpy.re/feeds/videos.rss?scope=local' },
              },
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(VideosForXMLSchema)),
              examples: {
                nightly: { externalValue: 'https://peertube2.cpy.re/feeds/videos.xml?scope=local' },
              },
            },
            'application/atom+xml': {
              schema: resolver(toStandardSchemaV1(VideosForXMLSchema)),
              examples: {
                nightly: {
                  externalValue: 'https://peertube2.cpy.re/feeds/videos.atom?scope=local',
                },
              },
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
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
              Type.Literal(16),
              Type.Literal(32),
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
          hasWebVideoFiles: Type.Optional(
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
            'application/xml': { schema: resolver(toStandardSchemaV1(VideosForXMLSchema)) },
            'application/rss+xml': { schema: resolver(toStandardSchemaV1(VideosForXMLSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(VideosForXMLSchema)) },
            'application/atom+xml': { schema: resolver(toStandardSchemaV1(VideosForXMLSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
        '406': { description: 'accept header unsupported' },
      },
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
              Type.Literal(16),
              Type.Literal(32),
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
          hasWebVideoFiles: Type.Optional(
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
      toStandardSchemaV1(
        Type.Object({
          videoChannelId: Type.Optional(Type.String()),
          playlistId: Type.Optional(Type.String()),
          enclosurePreference: Type.Optional(
            Type.Union([Type.Literal('video-only'), Type.Literal('audio-only')]),
          ),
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
              schema: resolver(toStandardSchemaV1(PodcastChaptersSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(PodcastChaptersSchema)) },
          },
        },
        '404': { description: 'video not found' },
        '406': { description: 'accept header unsupported' },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ videoId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
