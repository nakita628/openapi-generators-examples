import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  WorkspaceMembershipResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const workspaceMembershipsHandler = new Hono().get(
  '/workspace_memberships/:workspace_membership_gid',
  describeRoute({
    summary: 'Get a workspace membership',
    description: 'Returns the complete workspace record for a single workspace membership.',
    tags: ['Workspace memberships'],
    operationId: 'getWorkspaceMembership',
    responses: {
      '200': {
        description: 'Successfully retrieved the requested workspace membership.',
        content: {
          'application/json': {
            schema: resolver(type({ 'data?': WorkspaceMembershipResponseSchema })),
          },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '500': InternalServerErrorResponse,
    },
    security: [{ personalAccessToken: [] }, { oauth2: [] }],
  }),
  validator('param', type({ workspace_membership_gid: 'string' })),
  validator(
    'query',
    type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'created_at' | 'is_active' | 'is_admin' | 'is_guest' | 'is_view_only' | 'user' | 'user.name' | 'user_task_list' | 'user_task_list.name' | 'user_task_list.owner' | 'user_task_list.workspace' | 'vacation_dates' | 'vacation_dates.end_on' | 'vacation_dates.start_on' | 'workspace' | 'workspace.name'",
        ).array(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
