import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const filesHandler = new Hono()
  .get('/files/:file_id/', sValidator('param', type({ file_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/files/:file_id/',
    sValidator('param', type({ file_id: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/files/:file_id/versions/', sValidator('param', type({ file_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/files/:file_id/versions/:version_id/',
    sValidator('param', type({ file_id: 'string', version_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
