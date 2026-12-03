import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const testIdHandler = new Hono()
  .get('/:test_id', sValidator('param', v.object({ test_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/:test_id/zip', sValidator('param', v.object({ test_id: v.string() })), (c) => { throw new Error('Not implemented') })
