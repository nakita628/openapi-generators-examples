import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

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

export const dndTeamInfoHandler = new Hono().get(
  '/dnd.teamInfo',
  describeRoute({
    description: 'Retrieves the Do Not Disturb status for up to 50 users on a team.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/dnd.teamInfo',
    },
    operationId: 'dnd_teamInfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  users: {
                    U023BECGF: {
                      dnd_enabled: true,
                      next_dnd_end_ts: 1450423800,
                      next_dnd_start_ts: 1450387800,
                    },
                    W058CJVAA: { dnd_enabled: false, next_dnd_end_ts: 1, next_dnd_start_ts: 1 },
                  },
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { ok: DefsOkTrueSchema },
                  {
                    description:
                      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { ok: DefsOkFalseSchema },
                  {
                    description:
                      'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['dnd:read'] }],
    tags: ['dnd'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({ token: Type.Optional(Type.String()), users: Type.Optional(Type.String()) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
