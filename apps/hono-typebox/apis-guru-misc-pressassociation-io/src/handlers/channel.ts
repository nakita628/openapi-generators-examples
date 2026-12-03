import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const channelHandler = new Hono()
  .get(
    '/channel',
    tbValidator(
      'query',
      Type.Object({
        platformId: Type.Optional(Type.String({ default: 'd3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3' })),
        regionId: Type.Optional(Type.String({ default: 'afa4f624-da9b-54ce-b514-570345dbbdce' })),
        aliases: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        date: Type.Optional(Type.String({ pattern: 'date', default: '2018-09-15' })),
        scheduleStart: Type.Optional(
          Type.String({ pattern: 'date-time', default: '2015-05-05T00:00:00' }),
        ),
        scheduleEnd: Type.Optional(
          Type.String({ pattern: 'date-time', default: '2015-05-06T00:00:00' }),
        ),
        scheduleUpdatedSince: Type.Optional(
          Type.String({ pattern: 'date-time', default: '2015-05-05T00:00:00' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channel/:channelId',
    tbValidator('param', Type.Object({ channelId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        aliases: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
