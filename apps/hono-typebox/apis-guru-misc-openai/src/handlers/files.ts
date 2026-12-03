import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateFileRequestSchema } from '../components'

export const filesHandler = new Hono()
  .get('/files', (c) => { throw new Error('Not implemented') })
  .post('/files', tbValidator('form', CreateFileRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/files/:file_id', tbValidator('param', Type.Object({ file_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/files/:file_id',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/content',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
