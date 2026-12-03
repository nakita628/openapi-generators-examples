import { Elysia, t } from 'elysia'
import { ActionDeletenetworkaclentryModel } from './model'

export const actionDeletenetworkaclentry = new Elysia()
  .get('/#Action=DeleteNetworkAclEntry', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletenetworkaclentryModel.GET_DeleteNetworkAclEntryQuery,
    headers: ActionDeletenetworkaclentryModel.GET_DeleteNetworkAclEntryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified ingress or egress entry (rule) from the specified network ACL.',
      operationId: 'GET_DeleteNetworkAclEntry',
    },
  })
  .post('/#Action=DeleteNetworkAclEntry', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletenetworkaclentryModel.POST_DeleteNetworkAclEntryQuery,
    headers: ActionDeletenetworkaclentryModel.POST_DeleteNetworkAclEntryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified ingress or egress entry (rule) from the specified network ACL.',
      operationId: 'POST_DeleteNetworkAclEntry',
    },
  })
