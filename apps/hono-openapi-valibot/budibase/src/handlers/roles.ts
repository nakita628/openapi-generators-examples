import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { RolesAssignSchema, RolesUnAssignSchema, RolesOutputSchema } from '../components'

export const rolesHandler = new Hono()
  .post(
    '/roles/assign',
    describeRoute({
      operationId: 'roleAssign',
      summary: 'Assign a role to a list of users',
      description: 'This is a business/enterprise only endpoint',
      tags: ['roles'],
      responses: {
        '200': {
          description: 'Returns a list of updated user IDs',
          content: { 'application/json': { schema: resolver(RolesOutputSchema) } },
        },
      },
    }),
    validator('json', RolesAssignSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/roles/unassign',
    describeRoute({
      operationId: 'roleUnAssign',
      summary: 'Un-assign a role from a list of users',
      description: 'This is a business/enterprise only endpoint',
      tags: ['roles'],
      responses: {
        '200': {
          description: 'Returns a list of updated user IDs',
          content: { 'application/json': { schema: resolver(RolesOutputSchema) } },
        },
      },
    }),
    validator('json', RolesUnAssignSchema),
    (c) => { throw new Error('Not implemented') },
  )
