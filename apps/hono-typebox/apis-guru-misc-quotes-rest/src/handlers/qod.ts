import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const qodHandler = new Hono()
  .get(
    '/qod',
    tbValidator(
      'query',
      Type.Object({
        category: Type.Optional(Type.String()),
        language: Type.Optional(Type.String({ default: 'en' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/qod/categories',
    tbValidator(
      'query',
      Type.Object({
        language: Type.Optional(Type.String({ default: 'en' })),
        detailed: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/qod/languages', (c) => { throw new Error('Not implemented') })
