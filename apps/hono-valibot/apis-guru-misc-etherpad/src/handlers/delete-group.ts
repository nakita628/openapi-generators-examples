import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const deleteGroupHandler = new Hono()
  .get('/deleteGroup', sValidator('query', v.partial(v.object({ groupID: v.string() }))), (c) => { throw new Error('Not implemented') })
  .post(
    '/deleteGroup',
    sValidator('query', v.partial(v.object({ groupID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
