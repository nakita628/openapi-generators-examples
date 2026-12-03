import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { HookSchema } from '../components'

export const hooksHandler = new Hono()
  .get(
    '/hooks',
    sValidator(
      'query',
      z.object({
        site_id: z.string(),
        form_id: z.string().exactOptional(),
        event: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hooks',
    sValidator('query', z.object({ site_id: z.string() })),
    sValidator('json', HookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/hooks/:hook_id', sValidator('param', z.object({ hook_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/hooks/:hook_id',
    sValidator('param', z.object({ hook_id: z.string() })),
    sValidator('json', HookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/hooks/:hook_id', sValidator('param', z.object({ hook_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/hooks/:hook_id/enable', sValidator('param', z.object({ hook_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/hooks/types',
    sValidator('query', z.object({ site_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
