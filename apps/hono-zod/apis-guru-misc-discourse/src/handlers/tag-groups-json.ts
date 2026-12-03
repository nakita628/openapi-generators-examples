import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const tagGroupsJsonHandler = new Hono()
  .get('/tag_groups.json', (c) => { throw new Error('Not implemented') })
  .post('/tag_groups.json', sValidator('json', z.strictObject({ name: z.string() })), (c) => { throw new Error('Not implemented') })
