import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AddCustomHostnameSchema } from '../components'

export const teamsHandler = new Hono()
  .get('/teams/current/custom_domains', (c) => { throw new Error('Not implemented') })
  .post('/teams/current/custom_domains', tbValidator('json', AddCustomHostnameSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/teams/current/custom_domains/:domain_id',
    tbValidator('param', Type.Object({ domain_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
