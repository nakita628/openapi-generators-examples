import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminTeamsSettingsSetDefaultChannelsHandler = new Hono().post(
  '/admin.teams.settings.setDefaultChannels',
  describeRoute({
    description: 'Set the default channels of a workspace.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.teams.settings.setDefaultChannels',
    },
    operationId: 'admin_teams_settings_setDefaultChannels',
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
  validator(
    'form',
    z.object({
      channel_ids: z.string().meta({ description: 'An array of channel IDs.' }),
      team_id: z
        .string()
        .meta({ description: 'ID for the workspace to set the default channel for.' }),
      token: z
        .string()
        .meta({ description: 'Authentication token. Requires scope: `admin.teams:write`' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
