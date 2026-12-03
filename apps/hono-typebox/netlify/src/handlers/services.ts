import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const servicesHandler = new Hono()
  .get(
    '/services/',
    tbValidator('query', Type.Object({ search: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:addonName',
    tbValidator('param', Type.Object({ addonName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:addonName/manifest',
    tbValidator('param', Type.Object({ addonName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
