import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { UserGroupListSchema } from '../components'

export const userGroupsHandler = new Hono().get(
  '/user-groups',
  describeRoute({
    description:
      "View the user groups that your user account belongs to. This is typically configured by your account administator's dashboard.",
    operationId: 'getUserGroups',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserGroupListSchema)) },
        },
        description: 'List of user groups',
      },
    },
    summary: 'View your user groups',
    tags: ['User'],
  }),
  (c) => { throw new Error('Not implemented') },
)
