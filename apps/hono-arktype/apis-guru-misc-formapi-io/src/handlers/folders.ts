import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const foldersHandler = new Hono()
  .get('/folders/', sValidator('query', type({ 'parent_folder_id?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/folders/',
    sValidator('json', type({ folder: type({ name: 'string', 'parent_folder_id?': 'string' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/folders/:folder_id', sValidator('param', type({ folder_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/folders/:folder_id/move',
    sValidator('param', type({ folder_id: 'string' })),
    sValidator('json', type({ 'parent_folder_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/:folder_id/rename',
    sValidator('param', type({ folder_id: 'string' })),
    sValidator('json', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
