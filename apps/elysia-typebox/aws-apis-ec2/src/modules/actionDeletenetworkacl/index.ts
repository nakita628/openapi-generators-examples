import { Elysia, t } from 'elysia'
import { ActionDeletenetworkaclModel } from './model'

export const actionDeletenetworkacl = new Elysia()
  .get('/#Action=DeleteNetworkAcl', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletenetworkaclModel.GET_DeleteNetworkAclQuery,
    headers: ActionDeletenetworkaclModel.GET_DeleteNetworkAclHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Deletes the specified network ACL. You can't delete the ACL if it's associated with any subnets. You can't delete the default network ACL.",
      operationId: 'GET_DeleteNetworkAcl',
    },
  })
  .post('/#Action=DeleteNetworkAcl', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletenetworkaclModel.POST_DeleteNetworkAclQuery,
    headers: ActionDeletenetworkaclModel.POST_DeleteNetworkAclHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Deletes the specified network ACL. You can't delete the ACL if it's associated with any subnets. You can't delete the default network ACL.",
      operationId: 'POST_DeleteNetworkAcl',
    },
  })
