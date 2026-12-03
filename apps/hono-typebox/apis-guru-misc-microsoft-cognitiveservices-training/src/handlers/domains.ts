import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const domainsHandler = new Hono()
  .get('/domains', (c) => { throw new Error('Not implemented') })
  .get(
    '/domains/:domainId',
    tbValidator('param', Type.Object({ domainId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
