import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateFileRequestSchema } from '../components'

export const filesHandler = new Hono()
  .get('/files', (c) => { throw new Error('Not implemented') })
  .post('/files', sValidator('form', CreateFileRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/files/:file_id', sValidator('param', type({ file_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/files/:file_id', sValidator('param', type({ file_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/files/:file_id/content', sValidator('param', type({ file_id: 'string' })), (c) => { throw new Error('Not implemented') })
