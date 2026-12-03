import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ConfigurationPageTypeSchema } from '../components'

export const webHandler = new Hono()
  .get(
    '/web/ConfigurationPage',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(
          Type.Union([Type.String({ description: 'The name of the page.' }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/web/ConfigurationPages',
    tbValidator(
      'query',
      Type.Object({
        enableInMainMenu: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
        pageType: Type.Optional(ConfigurationPageTypeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
