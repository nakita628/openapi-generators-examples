import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminUsergroupsRemovechannelsModel } from './model'

export const adminUsergroupsRemovechannels = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.usergroups.removeChannels', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminUsergroupsRemovechannelsModel.admin_usergroups_removeChannelsHeaders,
    body: AdminUsergroupsRemovechannelsModel.admin_usergroups_removeChannelsBody,
    response: {
      200: AdminUsergroupsRemovechannelsModel.admin_usergroups_removeChannelsResponse200,
      default: AdminUsergroupsRemovechannelsModel.admin_usergroups_removeChannelsResponsedefault,
    },
    detail: {
      tags: ['admin.usergroups', 'admin'],
      description: 'Remove one or more default channels from an org-level IDP group (user group).',
      operationId: 'admin_usergroups_removeChannels',
      security: [{ slackAuth: ['admin.usergroups:write'] }],
    },
  })
