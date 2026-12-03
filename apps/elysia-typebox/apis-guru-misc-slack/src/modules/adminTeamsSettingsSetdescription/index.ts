import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminTeamsSettingsSetdescriptionModel } from './model'

export const adminTeamsSettingsSetdescription = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.teams.settings.setDescription', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminTeamsSettingsSetdescriptionModel.admin_teams_settings_setDescriptionHeaders,
    body: AdminTeamsSettingsSetdescriptionModel.admin_teams_settings_setDescriptionBody,
    response: {
      200: AdminTeamsSettingsSetdescriptionModel.admin_teams_settings_setDescriptionResponse200,
      default:
        AdminTeamsSettingsSetdescriptionModel.admin_teams_settings_setDescriptionResponsedefault,
    },
    detail: {
      tags: ['admin.teams.settings', 'admin'],
      description: 'Set the description of a given workspace.',
      operationId: 'admin_teams_settings_setDescription',
      security: [{ slackAuth: ['admin.teams:write'] }],
    },
  })
