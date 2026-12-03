import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminTeamsSettingsSeticonModel } from './model'

export const adminTeamsSettingsSeticon = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.teams.settings.setIcon', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminTeamsSettingsSeticonModel.admin_teams_settings_setIconBody,
    response: {
      200: AdminTeamsSettingsSeticonModel.admin_teams_settings_setIconResponse200,
      default: AdminTeamsSettingsSeticonModel.admin_teams_settings_setIconResponsedefault,
    },
    detail: {
      tags: ['admin.teams.settings', 'admin'],
      description: 'Sets the icon of a workspace.',
      operationId: 'admin_teams_settings_setIcon',
      security: [{ slackAuth: ['admin.teams:write'] }],
    },
  })
