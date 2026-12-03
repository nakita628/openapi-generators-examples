import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RolesAssignSchema, RolesUnAssignSchema } from '../components'

export const rolesHandler = new Hono()
  .post(
    '/roles/assign',
    sValidator('json', Schema.toStandardSchemaV1(RolesAssignSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/roles/unassign',
    sValidator('json', Schema.toStandardSchemaV1(RolesUnAssignSchema)),
    (c) => { throw new Error('Not implemented') },
  )
