import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateFileRequestSchema } from '../components'

export const filesHandler = new Hono()
  .get('/files', (c) => { throw new Error('Not implemented') })
  .post('/files', sValidator('form', CreateFileRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/files/:file_id', sValidator('param', v.object({ file_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/files/:file_id', sValidator('param', v.object({ file_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/files/:file_id/content', sValidator('param', v.object({ file_id: v.string() })), (c) => { throw new Error('Not implemented') })
