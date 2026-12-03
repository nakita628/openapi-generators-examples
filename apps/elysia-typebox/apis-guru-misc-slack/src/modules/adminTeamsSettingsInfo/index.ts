import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminTeamsSettingsInfoModel } from './model'

export const adminTeamsSettingsInfo = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/admin.teams.settings.info', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AdminTeamsSettingsInfoModel.admin_teams_settings_infoQuery,
    headers: AdminTeamsSettingsInfoModel.admin_teams_settings_infoHeaders,
    response: {
      200: AdminTeamsSettingsInfoModel.admin_teams_settings_infoResponse200,
      default: AdminTeamsSettingsInfoModel.admin_teams_settings_infoResponsedefault,
    },
    detail: {
      tags: ['admin.teams.settings', 'admin'],
      description: 'Fetch information about settings in a workspace',
      operationId: 'admin_teams_settings_info',
      security: [{ slackAuth: ['admin.teams:read'] }],
    },
  })
