import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { RolesAssignSchema, RolesUnAssignSchema } from '../components'

export const rolesHandler = new Hono()
  .post('/roles/assign', tbValidator('json', RolesAssignSchema), (c) => { throw new Error('Not implemented') })
  .post('/roles/unassign', tbValidator('json', RolesUnAssignSchema), (c) => { throw new Error('Not implemented') })
