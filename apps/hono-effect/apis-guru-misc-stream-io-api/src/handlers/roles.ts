import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateRoleRequestSchema } from '../components'

export const rolesHandler = new Hono()
  .get('/roles', (c) => { throw new Error('Not implemented') })
  .post('/roles', sValidator('json', Schema.toStandardSchemaV1(CreateRoleRequestSchema)), (c) => { throw new Error('Not implemented') })
  .delete('/roles/:name', (c) => { throw new Error('Not implemented') })
