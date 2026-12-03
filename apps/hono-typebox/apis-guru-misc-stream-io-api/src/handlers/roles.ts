import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CreateRoleRequestSchema } from '../components'

export const rolesHandler = new Hono()
  .get('/roles', (c) => { throw new Error('Not implemented') })
  .post('/roles', tbValidator('json', CreateRoleRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/roles/:name', (c) => { throw new Error('Not implemented') })
