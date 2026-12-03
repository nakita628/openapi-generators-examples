import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator(
      'param',
      v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })) }),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          message: v.pipe(
            v.pipe(v.string(), v.minCodePoints(30), v.maxCodePoints(2000)),
            v.description('Required if team manually reviews admission requests.'),
          ),
          password: v.pipe(
            v.string(),
            v.description('Optional password, if the team requires one.'),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })) }),
    ),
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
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
    validator(
      'param',
      v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })) }),
    ),
    validator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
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
    validator(
      'param',
      v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })) }),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          message: v.pipe(
            v.string(),
            v.description('The message to send to all your team members.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
