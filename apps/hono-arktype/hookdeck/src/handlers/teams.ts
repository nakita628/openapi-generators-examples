import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AddCustomHostnameSchema } from '../components'

export const teamsHandler = new Hono()
  .get('/teams/current/custom_domains', (c) => { throw new Error('Not implemented') })
  .post('/teams/current/custom_domains', sValidator('json', AddCustomHostnameSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/teams/current/custom_domains/:domain_id',
    sValidator('param', type({ domain_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
