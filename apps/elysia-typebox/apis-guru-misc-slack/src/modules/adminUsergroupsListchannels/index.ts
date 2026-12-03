import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminUsergroupsListchannelsModel } from './model'

export const adminUsergroupsListchannels = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/admin.usergroups.listChannels', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AdminUsergroupsListchannelsModel.admin_usergroups_listChannelsQuery,
    headers: AdminUsergroupsListchannelsModel.admin_usergroups_listChannelsHeaders,
    response: {
      200: AdminUsergroupsListchannelsModel.admin_usergroups_listChannelsResponse200,
      default: AdminUsergroupsListchannelsModel.admin_usergroups_listChannelsResponsedefault,
    },
    detail: {
      tags: ['admin.usergroups', 'admin'],
      description: 'List the channels linked to an org-level IDP group (user group).',
      operationId: 'admin_usergroups_listChannels',
      security: [{ slackAuth: ['admin.usergroups:read'] }],
    },
  })
