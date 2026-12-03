import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const noticesHandler = new Hono()
  .get(
    '/notices',
    tbValidator(
      'query',
      Type.Object({
        include_hidden: Type.Optional(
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
  .get('/notices/stats', (c) => { throw new Error('Not implemented') })
  .get('/notices/muted_checks', (c) => { throw new Error('Not implemented') })
  .delete('/notices/hidden', (c) => { throw new Error('Not implemented') })
  .post(
    '/notices/:notice_id/acknowledge',
    tbValidator('param', Type.Object({ notice_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notices/:notice_id/mute',
    tbValidator('param', Type.Object({ notice_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notices/:notice_id/hidden',
    tbValidator('param', Type.Object({ notice_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
