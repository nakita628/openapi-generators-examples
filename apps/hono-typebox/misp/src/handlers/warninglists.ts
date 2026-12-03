import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  WarninglistIdSchema,
  WarninglistsIdFilterSchema,
  WarninglistsNameFilterSchema,
} from '../components'

export const warninglistsHandler = new Hono()
  .get('/warninglists', (c) => { throw new Error('Not implemented') })
  .post(
    '/warninglists',
    tbValidator(
      'form',
      Type.Object({
        value: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Search term to be used to match warninglists name, description or type.',
            }),
            Type.Null(),
          ]),
        ),
        enabled: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/warninglists/toggleEnable',
    tbValidator(
      'form',
      Type.Object({
        id: Type.Optional(WarninglistsIdFilterSchema),
        name: Type.Optional(WarninglistsNameFilterSchema),
        enabled: Type.Optional(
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
    '/warninglists/view/:warninglistId',
    tbValidator('param', Type.Object({ warninglistId: WarninglistIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/warninglists/checkValue',
    tbValidator('json', Type.Array(Type.String({ examples: ['10.128.0.2'] }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/warninglists/update', (c) => { throw new Error('Not implemented') })
