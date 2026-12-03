import { Elysia, t } from 'elysia'
import { ActionCreatenetworkinterfacepermissionModel } from './model'

export const actionCreatenetworkinterfacepermission = new Elysia()
  .get('/#Action=CreateNetworkInterfacePermission', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatenetworkinterfacepermissionModel.GET_CreateNetworkInterfacePermissionQuery,
    headers:
      ActionCreatenetworkinterfacepermissionModel.GET_CreateNetworkInterfacePermissionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Grants an Amazon Web Services-authorized account permission to attach the specified network interface to an instance in their account.</p> <p>You can grant permission to a single Amazon Web Services account only, and only one account at a time.</p>',
      operationId: 'GET_CreateNetworkInterfacePermission',
    },
  })
  .post('/#Action=CreateNetworkInterfacePermission', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatenetworkinterfacepermissionModel.POST_CreateNetworkInterfacePermissionQuery,
    headers:
      ActionCreatenetworkinterfacepermissionModel.POST_CreateNetworkInterfacePermissionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Grants an Amazon Web Services-authorized account permission to attach the specified network interface to an instance in their account.</p> <p>You can grant permission to a single Amazon Web Services account only, and only one account at a time.</p>',
      operationId: 'POST_CreateNetworkInterfacePermission',
    },
  })
