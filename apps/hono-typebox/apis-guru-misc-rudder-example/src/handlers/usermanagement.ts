import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UsersSchema } from '../components'

export const usermanagementHandler = new Hono()
  .post('/usermanagement', tbValidator('json', UsersSchema), (c) => { throw new Error('Not implemented') })
  .get('/usermanagement/roles', (c) => { throw new Error('Not implemented') })
  .post(
    '/usermanagement/update/:username',
    tbValidator('param', Type.Object({ username: Type.String({ examples: ['JaneDoe'] }) })),
    tbValidator('json', UsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/usermanagement/users', (c) => { throw new Error('Not implemented') })
  .get('/usermanagement/users/reload', (c) => { throw new Error('Not implemented') })
  .delete(
    '/usermanagement/:username',
    tbValidator('param', Type.Object({ username: Type.String({ examples: ['JaneDoe'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
