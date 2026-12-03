import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { VideoPrivacySetSchema } from '../components'

export const feedsHandler = new Hono()
  .get(
    '/feeds/video-comments.:format',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feeds/videos.:format',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feeds/subscriptions.:format',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feeds/podcast/videos.xml',
    tbValidator(
      'query',
      Type.Object({
        videoChannelId: Type.Optional(Type.String()),
        playlistId: Type.Optional(Type.String()),
        enclosurePreference: Type.Optional(
          Type.Union([Type.Literal('video-only'), Type.Literal('audio-only')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feeds/podcast/video-chapters.json',
    tbValidator('query', Type.Object({ videoId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
