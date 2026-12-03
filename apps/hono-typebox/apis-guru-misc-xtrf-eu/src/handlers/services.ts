import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const servicesHandler = new Hono()
  .get(
    '/services/active',
    tbValidator('query', Type.Object({ nameEquals: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/all',
    tbValidator('query', Type.Object({ nameEquals: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
