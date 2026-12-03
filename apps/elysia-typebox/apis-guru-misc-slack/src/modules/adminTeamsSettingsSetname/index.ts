import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminTeamsSettingsSetnameModel } from './model'

export const adminTeamsSettingsSetname = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.teams.settings.setName', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminTeamsSettingsSetnameModel.admin_teams_settings_setNameHeaders,
    body: AdminTeamsSettingsSetnameModel.admin_teams_settings_setNameBody,
    response: {
      200: AdminTeamsSettingsSetnameModel.admin_teams_settings_setNameResponse200,
      default: AdminTeamsSettingsSetnameModel.admin_teams_settings_setNameResponsedefault,
    },
    detail: {
      tags: ['admin.teams.settings', 'admin'],
      description: 'Set the name of a given workspace.',
      operationId: 'admin_teams_settings_setName',
      security: [{ slackAuth: ['admin.teams:write'] }],
    },
  })
