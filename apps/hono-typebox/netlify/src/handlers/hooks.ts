import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { HookSchema } from '../components'

export const hooksHandler = new Hono()
  .get(
    '/hooks',
    tbValidator(
      'query',
      Type.Object({
        site_id: Type.String(),
        form_id: Type.Optional(Type.String()),
        event: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hooks',
    tbValidator('query', Type.Object({ site_id: Type.String() })),
    tbValidator('json', HookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/hooks/:hook_id', tbValidator('param', Type.Object({ hook_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/hooks/:hook_id',
    tbValidator('param', Type.Object({ hook_id: Type.String() })),
    tbValidator('json', HookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/hooks/:hook_id',
    tbValidator('param', Type.Object({ hook_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hooks/:hook_id/enable',
    tbValidator('param', Type.Object({ hook_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hooks/types',
    tbValidator('query', Type.Object({ site_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
