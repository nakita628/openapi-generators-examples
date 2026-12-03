import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UsersSchema } from '../components'

export const usermanagementHandler = new Hono()
  .post('/usermanagement', sValidator('json', UsersSchema), (c) => { throw new Error('Not implemented') })
  .get('/usermanagement/roles', (c) => { throw new Error('Not implemented') })
  .post(
    '/usermanagement/update/:username',
    sValidator(
      'param',
      v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['JaneDoe'] })) }),
    ),
    sValidator('json', UsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/usermanagement/users', (c) => { throw new Error('Not implemented') })
  .get('/usermanagement/users/reload', (c) => { throw new Error('Not implemented') })
  .delete(
    '/usermanagement/:username',
    sValidator(
      'param',
      v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['JaneDoe'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
