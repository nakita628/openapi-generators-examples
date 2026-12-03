import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { IdSchema } from '../components'

export const invitesHandler = new Hono()
  .get('/invites/:target', sValidator('param', type({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .post('/invites/:target', sValidator('param', type({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/invites/:target',
    sValidator('param', type({ target: IdSchema })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
