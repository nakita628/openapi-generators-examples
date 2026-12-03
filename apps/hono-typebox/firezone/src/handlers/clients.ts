import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ClientPutRequestSchema } from '../components'

export const clientsHandler = new Hono()
  .get('/clients/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/clients/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ClientPutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/clients/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/clients/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ClientPutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/clients/:id/verify', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put('/clients/:id/unverify', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/clients',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_cursor: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        firezone_id: Type.Optional(Type.String()),
        actor_id: Type.Optional(Type.String({ format: 'uuid' })),
        online: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        last_seen_before: Type.Optional(Type.String({ format: 'date-time' })),
        last_seen_after: Type.Optional(Type.String({ format: 'date-time' })),
        client_type: Type.Optional(
          Type.Union([
            Type.Literal('headless'),
            Type.Literal('gui'),
            Type.Literal('apple'),
            Type.Literal('android'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
