import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { OkSchema, ErrorSchema, TeamUpdatesSchema, TeamUpdatesOfTeamSchema } from '../components'

export const teamHandler = new Hono()
  .post(
    '/team/:teamId/join',
    describeRoute({
      operationId: 'teamIdJoin',
      summary: 'Join a team',
      description:
        'Join a team.\nIf the team requires a password but the `password` field is incorrect,\nthen the call fails with `403 Forbidden`.\nSimilarly, if the team join policy requires a confirmation but the\n`message` parameter is not given, then the call fails with\n`403 Forbidden`.\n',
      tags: ['Teams'],
      security: [{ OAuth2: ['team:write'] }],
      responses: {
        '200': {
          description: 'The request to join a team was successfully sent.',
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/teams-joinTeam.json' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ teamId: z.string().meta({ examples: ['coders'] }) })),
    validator(
      'form',
      z.object({
        message: z
          .string()
          .min(30)
          .max(2000)
          .meta({ description: 'Required if team manually reviews admission requests.' })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'Optional password, if the team requires one.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/team/:teamId/quit',
    describeRoute({
      operationId: 'teamIdQuit',
      summary: 'Leave a team',
      description: 'Leave a team.\n- <https://lichess.org/team>\n',
      tags: ['Teams'],
      security: [{ OAuth2: ['team:write'] }],
      responses: {
        '200': {
          description: 'The logged in user has successfully left the team.',
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/teams-quitTeam.json' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ teamId: z.string().meta({ examples: ['coders'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/updates',
    describeRoute({
      operationId: 'teamUpdates',
      summary: 'Get updates from your teams',
      description:
        'Paginator of the most recent updates posted by team leaders of teams you have joined.\n',
      tags: ['Teams'],
      security: [{ OAuth2: ['team:read'] }],
      responses: {
        '200': {
          description: 'A paginated list of team updates',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(TeamUpdatesSchema),
              examples: { default: { $ref: '#/components/examples/teams-updates.json' } },
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/updates/:teamId',
    describeRoute({
      operationId: 'teamUpdatesByTeamId',
      summary: 'Get updates from one of your teams',
      description:
        'Paginator of the most recent updates posted by team leaders of a team you have joined.\n',
      tags: ['Teams'],
      security: [{ OAuth2: ['team:read'] }],
      responses: {
        '200': {
          description: 'A paginated list of team updates',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(TeamUpdatesOfTeamSchema),
              examples: { default: { $ref: '#/components/examples/teams-updates-of-team.json' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ teamId: z.string().meta({ examples: ['coders'] }) })),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/team/:teamId/pm-all',
    describeRoute({
      operationId: 'teamIdPmAll',
      summary: 'Send a team update',
      description:
        'Send a team update to all members of a team.\nYou must be a team leader with the "Updates" permission.\n',
      tags: ['Teams'],
      security: [{ OAuth2: ['team:lead'] }],
      responses: {
        '200': {
          description: 'The update has been posted successfully.',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } },
          },
          content: {
            'application/json': {
              schema: resolver(OkSchema),
              examples: { default: { $ref: '#/components/examples/teams-sendTeamUpdate.json' } },
            },
          },
        },
        '400': {
          description: 'The update could not be posted.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ teamId: z.string().meta({ examples: ['coders'] }) })),
    validator(
      'form',
      z.object({
        message: z
          .string()
          .meta({ description: 'The message to send to all your team members.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
