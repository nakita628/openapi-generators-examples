import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const tagGroupsJsonHandler = new Hono()
  .get('/tag_groups.json', (c) => { throw new Error('Not implemented') })
  .post('/tag_groups.json', sValidator('json', v.strictObject({ name: v.string() })), (c) => { throw new Error('Not implemented') })
