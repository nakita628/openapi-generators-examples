import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const teamsHandler = new Hono()
  .get('/teams/channel', sValidator('query', v.object({ broadcaster_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/teams',
    sValidator('query', v.partial(v.object({ name: v.string(), id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
