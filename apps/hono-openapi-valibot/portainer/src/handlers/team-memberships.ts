import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  PortainerTeamMembershipSchema,
  TeammembershipsTeamMembershipCreatePayloadSchema,
  TeammembershipsTeamMembershipUpdatePayloadSchema,
} from '../components'

export const teamMembershipsHandler = new Hono()
  .get(
    '/team_memberships',
    describeRoute({
      description:
        'List team memberships. Access is only available to administrators and team leaders. Team leaders only see memberships of teams they lead.\n**Access policy**: administrator or team leader',
      operationId: 'TeamMembershipList',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(v.array(PortainerTeamMembershipSchema)) },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'List team memberships',
      tags: ['team_memberships'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/team_memberships',
    describeRoute({
      description:
        'Create a new team memberships. Access is only available to administrators or leaders of the associated team.\n**Access policy**: administrator or leaders of the associated team',
      operationId: 'TeamMembershipCreate',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PortainerTeamMembershipSchema) } },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied to manage memberships' },
        '409': { description: 'Team membership already registered' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create a new team membership',
      tags: ['team_memberships'],
    }),
    validator('json', TeammembershipsTeamMembershipCreatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/team_memberships/:id',
    describeRoute({
      description:
        'Update a team membership. Access is only available to administrators or leaders of the associated team.\n**Access policy**: administrator or leaders of the associated team',
      operationId: 'TeamMembershipUpdate',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PortainerTeamMembershipSchema) } },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'TeamMembership not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Update a team membership',
      tags: ['team_memberships'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', TeammembershipsTeamMembershipUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/team_memberships/:id',
    describeRoute({
      description:
        'Remove a team membership. Access is only available to administrators or leaders of the associated team.\n**Access policy**: administrator or leaders of the associated team',
      operationId: 'TeamMembershipDelete',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'TeamMembership not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Remove a team membership',
      tags: ['team_memberships'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
