import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const catalogueHandler = new Hono()
  .get('/catalogue', (c) => { throw new Error('Not implemented') })
  .get(
    '/catalogue/:catalogueId',
    tbValidator('param', Type.Object({ catalogueId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogue/:catalogueId/asset',
    tbValidator('param', Type.Object({ catalogueId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        title: Type.Optional(Type.String()),
        start: Type.Optional(Type.String({ pattern: 'date-time', default: '2015-05-05T00:00:00' })),
        end: Type.Optional(Type.String({ pattern: 'date-time', default: '2015-05-06T00:00:00' })),
        updatedAfter: Type.Optional(
          Type.String({ pattern: 'date-time', default: '2015-05-06T00:00:00' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '500',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
  .get(
    '/catalogue/:catalogueId/asset/:assetId',
    tbValidator('param', Type.Object({ catalogueId: Type.String(), assetId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
