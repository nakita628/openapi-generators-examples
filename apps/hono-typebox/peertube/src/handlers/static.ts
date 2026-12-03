import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const staticHandler = new Hono()
  .get(
    '/static/web-videos/:filename',
    tbValidator('param', Type.Object({ filename: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/static/web-videos/private/:filename',
    tbValidator('param', Type.Object({ filename: Type.String() })),
    tbValidator('query', Type.Object({ videoFileToken: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/static/streaming-playlists/hls/:filename',
    tbValidator('param', Type.Object({ filename: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/static/streaming-playlists/hls/private/:filename',
    tbValidator('param', Type.Object({ filename: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        videoFileToken: Type.Optional(Type.String()),
        reinjectVideoFileToken: Type.Optional(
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
