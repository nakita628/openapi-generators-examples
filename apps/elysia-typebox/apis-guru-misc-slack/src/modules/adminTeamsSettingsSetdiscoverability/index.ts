import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminTeamsSettingsSetdiscoverabilityModel } from './model'

export const adminTeamsSettingsSetdiscoverability = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.teams.settings.setDiscoverability', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      AdminTeamsSettingsSetdiscoverabilityModel.admin_teams_settings_setDiscoverabilityHeaders,
    body: AdminTeamsSettingsSetdiscoverabilityModel.admin_teams_settings_setDiscoverabilityBody,
    response: {
      200: AdminTeamsSettingsSetdiscoverabilityModel.admin_teams_settings_setDiscoverabilityResponse200,
      default:
        AdminTeamsSettingsSetdiscoverabilityModel.admin_teams_settings_setDiscoverabilityResponsedefault,
    },
    detail: {
      tags: ['admin.teams.settings', 'admin'],
      description:
        'An API method that allows admins to set the discoverability of a given workspace',
      operationId: 'admin_teams_settings_setDiscoverability',
      security: [{ slackAuth: ['admin.teams:write'] }],
    },
  })
