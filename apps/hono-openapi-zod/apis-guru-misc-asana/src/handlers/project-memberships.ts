import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ProjectMembershipResponseSchema,
  BadRequestResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const projectMembershipsHandler = new Hono().get(
  '/project_memberships/:project_membership_gid',
  describeRoute({
    description: 'Returns the complete project record for a single project membership.',
    operationId: 'getProjectMembership',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(z.object({ data: ProjectMembershipResponseSchema.exactOptional() })),
          },
        },
        description: 'Successfully retrieved the requested project membership.',
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '500': InternalServerErrorResponse,
    },
    summary: 'Get a project membership',
    tags: ['Project memberships'],
  }),
  validator('param', z.object({ project_membership_gid: z.string() })),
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
