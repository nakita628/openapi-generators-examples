import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AddDomainRequestSchema } from '../components'

export const domainsHandler = new Hono()
  .get('/domains', (c) => { throw new Error('Not implemented') })
  .post('/domains', tbValidator('json', AddDomainRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/domains/verify/:domain',
    tbValidator('param', Type.Object({ domain: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/verify/:domain',
    tbValidator('param', Type.Object({ domain: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:domain',
    tbValidator('param', Type.Object({ domain: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
