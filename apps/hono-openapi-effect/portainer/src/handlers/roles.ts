import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { PortainerRoleSchema } from '../components'

export const rolesHandler = new Hono().get(
  '/roles',
  describeRoute({
    description: 'List all roles available for use\n**Access policy**: administrator',
    operationId: 'RoleList',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PortainerRoleSchema))),
          },
        },
      },
      '500': { description: 'Server error' },
    },
    security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    summary: 'List roles',
    tags: ['roles'],
  }),
  (c) => { throw new Error('Not implemented') },
)
