import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UsersSchema } from '../components'

export const usermanagementHandler = new Hono()
  .post('/usermanagement', sValidator('json', UsersSchema), (c) => { throw new Error('Not implemented') })
  .get('/usermanagement/roles', (c) => { throw new Error('Not implemented') })
  .post(
    '/usermanagement/update/:username',
    sValidator('param', z.object({ username: z.string().meta({ examples: ['JaneDoe'] }) })),
    sValidator('json', UsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/usermanagement/users', (c) => { throw new Error('Not implemented') })
  .get('/usermanagement/users/reload', (c) => { throw new Error('Not implemented') })
  .delete(
    '/usermanagement/:username',
    sValidator('param', z.object({ username: z.string().meta({ examples: ['JaneDoe'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
