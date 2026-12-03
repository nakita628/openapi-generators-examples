import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  WorkspaceMembershipResponseSchema,
  BadRequestResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const workspaceMembershipsHandler = new Hono().get(
  '/workspace_memberships/:workspace_membership_gid',
  describeRoute({
    description: 'Returns the complete workspace record for a single workspace membership.',
    operationId: 'getWorkspaceMembership',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(z.object({ data: WorkspaceMembershipResponseSchema.exactOptional() })),
          },
        },
        description: 'Successfully retrieved the requested workspace membership.',
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '500': InternalServerErrorResponse,
    },
    summary: 'Get a workspace membership',
    tags: ['Workspace memberships'],
  }),
  validator('param', z.object({ workspace_membership_gid: z.string() })),
  validator(
    'query',
    z.object({
      opt_pretty: z.stringbool().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
