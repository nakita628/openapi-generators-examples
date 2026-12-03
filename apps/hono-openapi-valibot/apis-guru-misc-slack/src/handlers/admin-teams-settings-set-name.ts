import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminTeamsSettingsSetNameHandler = new Hono().post(
  '/admin.teams.settings.setName',
  describeRoute({
    description: 'Set the name of a given workspace.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.teams.settings.setName',
    },
    operationId: 'admin_teams_settings_setName',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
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
    security: [{ slackAuth: ['admin.teams:write'] }],
    tags: ['admin.teams.settings', 'admin'],
  }),
  validator('header', v.object({ token: v.string() })),
  validator(
    'form',
    v.object({
      name: v.pipe(v.string(), v.description('The new name of the workspace.')),
      team_id: v.pipe(v.string(), v.description('ID for the workspace to set the name for.')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
