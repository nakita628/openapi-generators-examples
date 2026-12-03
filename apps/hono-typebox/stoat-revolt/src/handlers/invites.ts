import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { IdSchema } from '../components'

export const invitesHandler = new Hono()
  .get('/invites/:target', tbValidator('param', Type.Object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .post('/invites/:target', tbValidator('param', Type.Object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/invites/:target',
    tbValidator('param', Type.Object({ target: IdSchema })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
