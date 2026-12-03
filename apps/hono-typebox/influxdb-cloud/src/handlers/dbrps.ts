import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { DBRPUpdateSchema, DBRPCreateSchema } from '../components'

export const dbrpsHandler = new Hono()
  .get(
    '/dbrps',
    tbValidator(
      'query',
      Type.Object({
        orgID: Type.Optional(Type.String()),
        org: Type.Optional(Type.String()),
        id: Type.Optional(Type.String()),
        bucketID: Type.Optional(Type.String()),
        default: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        db: Type.Optional(Type.String()),
        rp: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbrps',
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', DBRPCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbrps/:dbrpID',
    tbValidator('param', Type.Object({ dbrpID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ orgID: Type.Optional(Type.String()), org: Type.Optional(Type.String()) }),
    ),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbrps/:dbrpID',
    tbValidator('param', Type.Object({ dbrpID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ orgID: Type.Optional(Type.String()), org: Type.Optional(Type.String()) }),
    ),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dbrps/:dbrpID',
    tbValidator('param', Type.Object({ dbrpID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ orgID: Type.Optional(Type.String()), org: Type.Optional(Type.String()) }),
    ),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', DBRPUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
