import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const tagGroupsHandler = new Hono()
  .get('/tag_groups/:id.json', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/tag_groups/:id.json',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
