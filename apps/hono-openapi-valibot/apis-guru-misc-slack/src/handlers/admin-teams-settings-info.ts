import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminTeamsSettingsInfoHandler = new Hono().get(
  '/admin.teams.settings.info',
  describeRoute({
    description: 'Fetch information about settings in a workspace',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.teams.settings.info',
    },
    operationId: 'admin_teams_settings_info',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  team: {
                    default_channels: 'array',
                    domain: 'string',
                    email_domain: 'string',
                    enterprise_id: 'string',
                    enterprise_name: 'string',
                    icon: 'array',
                    id: 'string',
                    name: 'string',
                  },
                },
              },
            },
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
    tags: ['admin.teams.settings', 'admin'],
  }),
  validator('query', v.object({ team_id: v.string() })),
  validator('header', v.object({ token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
