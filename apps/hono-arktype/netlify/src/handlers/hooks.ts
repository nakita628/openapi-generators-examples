import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { HookSchema } from '../components'

export const hooksHandler = new Hono()
  .get(
    '/hooks',
    sValidator('query', type({ site_id: 'string', 'form_id?': 'string', 'event?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hooks',
    sValidator('query', type({ site_id: 'string' })),
    sValidator('json', HookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/hooks/:hook_id', sValidator('param', type({ hook_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/hooks/:hook_id',
    sValidator('param', type({ hook_id: 'string' })),
    sValidator('json', HookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/hooks/:hook_id', sValidator('param', type({ hook_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/hooks/:hook_id/enable', sValidator('param', type({ hook_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/hooks/types', sValidator('query', type({ 'site_id?': 'string' })), (c) => { throw new Error('Not implemented') })
