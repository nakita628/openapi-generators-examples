import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { PermissionListSchema } from '../components'

export const permissionsHandler = new Hono().get(
  '/permissions',
  describeRoute({
    description:
      'View a list of permissions that your user account is authorized for, configured either by default, or by your account administator.',
    operationId: 'getPermissions',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(PermissionListSchema)) },
        },
        description: 'List of permission strings',
      },
    },
    summary: 'View your permissions',
    tags: ['User'],
  }),
  (c) => { throw new Error('Not implemented') },
)
