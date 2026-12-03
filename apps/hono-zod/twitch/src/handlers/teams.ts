import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const teamsHandler = new Hono()
  .get('/teams/channel', sValidator('query', z.object({ broadcaster_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/teams',
    sValidator(
      'query',
      z.object({ name: z.string().exactOptional(), id: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
