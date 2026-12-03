import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { IdSchema } from '../components'

export const invitesHandler = new Hono()
  .get('/invites/:target', sValidator('param', v.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .post('/invites/:target', sValidator('param', v.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/invites/:target',
    sValidator('param', v.object({ target: IdSchema })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
