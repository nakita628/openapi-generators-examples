import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { MembershipInputSchema } from '../components'

export const membershipsHandler = new Hono()
  .get(
    '/memberships/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/memberships/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    tbValidator('json', MembershipInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/memberships/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
