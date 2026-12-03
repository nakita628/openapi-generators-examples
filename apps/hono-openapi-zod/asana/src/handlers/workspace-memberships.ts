import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            schema: resolver(z.object({ data: WorkspaceMembershipResponseSchema.exactOptional() })),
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
  validator('param', z.object({ workspace_membership_gid: z.string() })),
  validator(
    'query',
    z.object({
      opt_pretty: z.stringbool().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'created_at',
              'is_active',
              'is_admin',
              'is_guest',
              'is_view_only',
              'user',
              'user.name',
              'user_task_list',
              'user_task_list.name',
              'user_task_list.owner',
              'user_task_list.workspace',
              'vacation_dates',
              'vacation_dates.end_on',
              'vacation_dates.start_on',
              'workspace',
              'workspace.name',
            ]),
          ),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
