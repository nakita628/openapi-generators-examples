import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { UserGroupSchema, UserUpdateContentSchema } from '../components'

export const corporateHandler = new Hono()
  .get('/corporate', (c) => { throw new Error('Not implemented') })
  .get('/corporate/permissions', (c) => { throw new Error('Not implemented') })
  .get('/corporate/user-groups', (c) => { throw new Error('Not implemented') })
  .post('/corporate/user-groups', tbValidator('json', UserGroupSchema), (c) => { throw new Error('Not implemented') })
  .get('/corporate/users', (c) => { throw new Error('Not implemented') })
  .post('/corporate/users', tbValidator('json', UserUpdateContentSchema), (c) => { throw new Error('Not implemented') })
