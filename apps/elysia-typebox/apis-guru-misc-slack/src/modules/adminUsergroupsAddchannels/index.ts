import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminUsergroupsAddchannelsModel } from './model'

export const adminUsergroupsAddchannels = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.usergroups.addChannels', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminUsergroupsAddchannelsModel.admin_usergroups_addChannelsHeaders,
    body: AdminUsergroupsAddchannelsModel.admin_usergroups_addChannelsBody,
    response: {
      200: AdminUsergroupsAddchannelsModel.admin_usergroups_addChannelsResponse200,
      default: AdminUsergroupsAddchannelsModel.admin_usergroups_addChannelsResponsedefault,
    },
    detail: {
      tags: ['admin.usergroups', 'admin'],
      description: 'Add one or more default channels to an IDP group.',
      operationId: 'admin_usergroups_addChannels',
      security: [{ slackAuth: ['admin.usergroups:write'] }],
    },
  })
