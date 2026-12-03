import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const actionHandler = new Hono()
  .post(
    '/action/gravity',
    tbValidator(
      'query',
      Type.Object({
        color: Type.Optional(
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
  .post('/action/restartdns', (c) => { throw new Error('Not implemented') })
  .post('/action/flush/logs', (c) => { throw new Error('Not implemented') })
  .post('/action/flush/arp', (c) => { throw new Error('Not implemented') })
  .post('/action/flush/network', (c) => { throw new Error('Not implemented') })
