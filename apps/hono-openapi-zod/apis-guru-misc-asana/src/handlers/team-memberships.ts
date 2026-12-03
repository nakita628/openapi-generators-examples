import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TeamMembershipCompactSchema,
  BadRequestResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const teamMembershipsHandler = new Hono()
  .get(
    '/team_memberships',
    describeRoute({
      description: 'Returns compact team membership records.',
      operationId: 'getTeamMemberships',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({ data: z.array(TeamMembershipCompactSchema).exactOptional() }),
              ),
            },
          },
          description: 'Successfully retrieved the requested team memberships.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get team memberships',
      tags: ['Team memberships'],
    }),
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        team: z.string().exactOptional(),
        user: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team_memberships/:team_membership_gid',
    describeRoute({
      description: 'Returns the complete team membership record for a single team membership.',
      operationId: 'getTeamMembership',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: TeamMembershipCompactSchema.exactOptional() })),
            },
          },
          description: 'Successfully retrieved the requested team membership.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get a team membership',
      tags: ['Team memberships'],
    }),
    validator('param', z.object({ team_membership_gid: z.string() })),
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
