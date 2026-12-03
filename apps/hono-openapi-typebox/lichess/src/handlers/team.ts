import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OkSchema, ErrorSchema, TeamUpdatesSchema, TeamUpdatesOfTeamSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(OkSchema)),
              examples: { default: { $ref: '#/components/examples/teams-joinTeam.json' } },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ teamId: Type.String({ examples: ['coders'] }) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          message: Type.Optional(
            Type.String({
              minLength: 30,
              maxLength: 2000,
              description: 'Required if team manually reviews admission requests.',
            }),
          ),
          password: Type.Optional(
            Type.String({ description: 'Optional password, if the team requires one.' }),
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
              schema: resolver(toStandardSchemaV1(OkSchema)),
              examples: { default: { $ref: '#/components/examples/teams-quitTeam.json' } },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ teamId: Type.String({ examples: ['coders'] }) })),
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
              schema: resolver(toStandardSchemaV1(TeamUpdatesSchema)),
              examples: { default: { $ref: '#/components/examples/teams-updates.json' } },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(TeamUpdatesOfTeamSchema)),
              examples: { default: { $ref: '#/components/examples/teams-updates-of-team.json' } },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ teamId: Type.String({ examples: ['coders'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(OkSchema)),
              examples: { default: { $ref: '#/components/examples/teams-sendTeamUpdate.json' } },
            },
          },
        },
        '400': {
          description: 'The update could not be posted.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ teamId: Type.String({ examples: ['coders'] }) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          message: Type.Optional(
            Type.String({ description: 'The message to send to all your team members.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
