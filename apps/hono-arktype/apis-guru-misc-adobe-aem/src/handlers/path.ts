import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pathHandler = new Hono()
  .post(
    '/:path/',
    sValidator('param', type({ path: 'string' })),
    sValidator('query', type({ 'jcr:primaryType': 'string', ':name': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:path/:name', sValidator('param', type({ path: 'string', name: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/:path/:name',
    sValidator('param', type({ path: 'string', name: 'string' })),
    sValidator('query', type({ ':operation?': 'string', 'deleteAuthorizable?': 'string' })),
    sValidator('form', type({ 'file?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/:path/:name', sValidator('param', type({ path: 'string', name: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/:path/:name.rw.html',
    sValidator('param', type({ path: 'string', name: 'string' })),
    sValidator('query', type({ 'addMembers?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
