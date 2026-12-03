import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateFileRequestSchema } from '../components'

export const filesHandler = new Hono()
  .get('/files', (c) => { throw new Error('Not implemented') })
  .post('/files', sValidator('form', CreateFileRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/files/:file_id', sValidator('param', z.object({ file_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/files/:file_id', sValidator('param', z.object({ file_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/files/:file_id/content', sValidator('param', z.object({ file_id: z.string() })), (c) => { throw new Error('Not implemented') })
