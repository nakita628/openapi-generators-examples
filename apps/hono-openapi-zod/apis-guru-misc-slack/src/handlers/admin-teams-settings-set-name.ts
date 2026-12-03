import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z
                .looseObject({ ok: DefsOkTrueSchema })
                .meta({
                  description:
                    'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                }),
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
              z
                .looseObject({ ok: DefsOkFalseSchema })
                .meta({
                  description:
                    'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                }),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.teams:write'] }],
    tags: ['admin.teams.settings', 'admin'],
  }),
  validator('header', z.object({ token: z.string() })),
  validator(
    'form',
    z.object({
      name: z.string().meta({ description: 'The new name of the workspace.' }),
      team_id: z.string().meta({ description: 'ID for the workspace to set the name for.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
