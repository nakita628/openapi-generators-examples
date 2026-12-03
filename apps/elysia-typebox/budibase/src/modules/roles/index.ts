import { Elysia } from 'elysia'
import { RolesAssignSchema, RolesOutputSchema, RolesUnAssignSchema } from '../../components/schemas'
import { RolesModel } from './model'

export const roles = new Elysia()
  .model({
    RolesAssign: RolesAssignSchema,
    RolesOutput: RolesOutputSchema,
    RolesUnAssign: RolesUnAssignSchema,
  })
  .post('/roles/assign', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RolesAssign',
    response: { 200: 'RolesOutput' },
    detail: {
      tags: ['roles'],
      summary: 'Assign a role to a list of users',
      description: 'This is a business/enterprise only endpoint',
      operationId: 'roleAssign',
    },
  })
  .post('/roles/unassign', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RolesUnAssign',
    response: { 200: 'RolesOutput' },
    detail: {
      tags: ['roles'],
      summary: 'Un-assign a role from a list of users',
      description: 'This is a business/enterprise only endpoint',
      operationId: 'roleUnAssign',
    },
  })
