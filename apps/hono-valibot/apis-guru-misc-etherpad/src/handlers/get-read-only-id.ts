import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getReadOnlyIdHandler = new Hono()
  .get('/getReadOnlyID', sValidator('query', v.partial(v.object({ padID: v.string() }))), (c) => { throw new Error('Not implemented') })
  .post(
    '/getReadOnlyID',
    sValidator('query', v.partial(v.object({ padID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
