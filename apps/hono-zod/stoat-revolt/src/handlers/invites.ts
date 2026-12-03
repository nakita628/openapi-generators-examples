import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IdSchema } from '../components'

export const invitesHandler = new Hono()
  .get('/invites/:target', sValidator('param', z.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .post('/invites/:target', sValidator('param', z.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/invites/:target',
    sValidator('param', z.object({ target: IdSchema })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
