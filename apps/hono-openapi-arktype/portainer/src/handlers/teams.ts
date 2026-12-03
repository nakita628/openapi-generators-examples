import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PortainerTeamSchema,
  PortainerTeamMembershipSchema,
  TeamsTeamCreatePayloadSchema,
  TeamsTeamUpdatePayloadSchema,
} from '../components'

export const teamsHandler = new Hono()
  .get(
    '/teams',
    describeRoute({
      description:
        'List teams. For non-administrator users, will only list the teams they are member of.\n**Access policy**: restricted',
      operationId: 'TeamList',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(type(PortainerTeamSchema).array()) } },
        },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'List teams',
      tags: ['teams'],
    }),
    validator(
      'query',
      type({
        'onlyLedTeams?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'environmentId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams',
    describeRoute({
      description: 'Create a new team.\n**Access policy**: administrator',
      operationId: 'TeamCreate',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PortainerTeamSchema) } },
        },
        '400': { description: 'Invalid request' },
        '409': { description: 'A team with the same name already exists' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create a new team',
      tags: ['teams'],
    }),
    validator('json', TeamsTeamCreatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:id',
    describeRoute({
      description:
        'Retrieve details about a team. Access is only available for administrator and leaders of that team.\n**Access policy**: administrator',
      operationId: 'TeamInspect',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PortainerTeamSchema) } },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'Team not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Inspect a team',
      tags: ['teams'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:id',
    describeRoute({
      description: 'Update a team.\n**Access policy**: administrator',
      operationId: 'TeamUpdate',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PortainerTeamSchema) } },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'Team not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Update a team',
      tags: ['teams'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', TeamsTeamUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:id',
    describeRoute({
      description: 'Remove a team.\n**Access policy**: administrator',
      operationId: 'TeamDelete',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'Team not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Remove a team',
      tags: ['teams'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:id/memberships',
    describeRoute({
      description:
        'List team memberships. Access is only available to administrators and team leaders.\n**Access policy**: restricted',
      operationId: 'TeamMemberships',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(type(PortainerTeamMembershipSchema).array()) },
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
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
