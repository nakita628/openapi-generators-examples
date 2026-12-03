import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminTeamsSettingsSetdefaultchannelsModel } from './model'

export const adminTeamsSettingsSetdefaultchannels = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.teams.settings.setDefaultChannels', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminTeamsSettingsSetdefaultchannelsModel.admin_teams_settings_setDefaultChannelsBody,
    response: {
      200: AdminTeamsSettingsSetdefaultchannelsModel.admin_teams_settings_setDefaultChannelsResponse200,
      default:
        AdminTeamsSettingsSetdefaultchannelsModel.admin_teams_settings_setDefaultChannelsResponsedefault,
    },
    detail: {
      tags: ['admin.teams.settings', 'admin'],
      description: 'Set the default channels of a workspace.',
      operationId: 'admin_teams_settings_setDefaultChannels',
      security: [{ slackAuth: ['admin.teams:write'] }],
    },
  })
