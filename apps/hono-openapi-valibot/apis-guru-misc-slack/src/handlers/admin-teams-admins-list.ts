import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminTeamsAdminsListHandler = new Hono().get(
  '/admin.teams.admins.list',
  describeRoute({
    description: 'List all of the admins on a given workspace.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.teams.admins.list',
    },
    operationId: 'admin_teams_admins_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { admin_ids: ['U1234'], ok: true } } },
            schema: resolver(
              v.pipe(
                v.looseObject({ ok: DefsOkTrueSchema }),
                v.description(
                  'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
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
              v.pipe(
                v.looseObject({ ok: DefsOkFalseSchema }),
                v.description(
                  'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.teams:read'] }],
    tags: ['admin.teams.admins', 'admin'],
  }),
  validator(
    'query',
    v.object({
      token: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      cursor: v.optional(v.string()),
      team_id: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
