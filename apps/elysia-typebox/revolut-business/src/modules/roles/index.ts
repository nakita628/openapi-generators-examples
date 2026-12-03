import { Elysia } from 'elysia'
import { ErrorWithIdSchema, RoleSchema } from '../../components/schemas'
import { RolesModel } from './model'

export const roles = new Elysia()
  .model({ ErrorWithId: ErrorWithIdSchema, Role: RoleSchema })
  .get('/roles', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: RolesModel.getRolesQuery,
    headers: RolesModel.getRolesHeaders,
    response: {
      200: RolesModel.getRolesResponse200,
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Retrieve team roles',
      description:
        'Get the list of roles for your business.\n\nThe results are paginated and sorted by the `created_at` date in reverse chronological order.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Read | `team-members:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getRoles',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
