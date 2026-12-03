import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { RolesAssignSchema, RolesUnAssignSchema } from '../components'

export const rolesHandler = new Hono()
  .post('/roles/assign', sValidator('json', RolesAssignSchema), (c) => { throw new Error('Not implemented') })
  .post('/roles/unassign', sValidator('json', RolesUnAssignSchema), (c) => { throw new Error('Not implemented') })
