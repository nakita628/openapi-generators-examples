import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ProjectMembershipNormalResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const projectMembershipsHandler = new Hono().get(
  '/project_memberships/:project_membership_gid',
  describeRoute({
    summary: 'Get a project membership',
    description: 'Returns the complete project record for a single project membership.',
    tags: ['Project memberships'],
    operationId: 'getProjectMembership',
    responses: {
      '200': {
        description: 'Successfully retrieved the requested project membership.',
        content: {
          'application/json': {
            schema: resolver(v.partial(v.object({ data: ProjectMembershipNormalResponseSchema }))),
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
  validator('param', v.object({ project_membership_gid: v.string() })),
  validator(
    'query',
    v.partial(
      v.object({
        opt_pretty: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        opt_fields: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'access_level',
              'member',
              'member.name',
              'parent',
              'parent.name',
              'parent.resource_subtype',
              'project',
              'project.name',
              'project.resource_subtype',
              'user',
              'user.name',
              'write_access',
            ]),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
