import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SSHKeyCreateInputSchema, SSHKeyInputSchema } from '../components'

export const sshKeysHandler = new Hono()
  .get(
    '/ssh-keys',
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        include: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ssh-keys',
    tbValidator('query', Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    tbValidator('json', SSHKeyCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ssh-keys/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ssh-keys/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    tbValidator('json', SSHKeyInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ssh-keys/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
