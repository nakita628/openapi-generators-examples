import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { HookSchema } from '../components'

export const hooksHandler = new Hono()
  .get(
    '/hooks',
    sValidator(
      'query',
      v.object({
        site_id: v.string(),
        form_id: v.optional(v.string()),
        event: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hooks',
    sValidator('query', v.object({ site_id: v.string() })),
    sValidator('json', HookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/hooks/:hook_id', sValidator('param', v.object({ hook_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/hooks/:hook_id',
    sValidator('param', v.object({ hook_id: v.string() })),
    sValidator('json', HookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/hooks/:hook_id', sValidator('param', v.object({ hook_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/hooks/:hook_id/enable', sValidator('param', v.object({ hook_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/hooks/types', sValidator('query', v.partial(v.object({ site_id: v.string() }))), (c) => { throw new Error('Not implemented') })
