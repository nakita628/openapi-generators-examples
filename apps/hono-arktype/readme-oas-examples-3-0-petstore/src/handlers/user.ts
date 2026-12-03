import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UserSchema } from '../components'

export const userHandler = new Hono()
  .post('/user', sValidator('json', UserSchema), (c) => { throw new Error('Not implemented') })
  .post('/user/createWithArray', sValidator('json', type(UserSchema).array()), (c) => { throw new Error('Not implemented') })
  .post('/user/createWithList', sValidator('json', type(UserSchema).array()), (c) => { throw new Error('Not implemented') })
  .get(
    '/user/login',
    sValidator('query', type({ username: 'string', password: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/logout', (c) => { throw new Error('Not implemented') })
  .get('/user/:username', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/user/:username',
    sValidator('param', type({ username: 'string' })),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/:username', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
