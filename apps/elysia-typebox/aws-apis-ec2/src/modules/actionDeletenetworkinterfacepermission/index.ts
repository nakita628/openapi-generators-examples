import { Elysia, t } from 'elysia'
import { ActionDeletenetworkinterfacepermissionModel } from './model'

export const actionDeletenetworkinterfacepermission = new Elysia()
  .get('/#Action=DeleteNetworkInterfacePermission', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletenetworkinterfacepermissionModel.GET_DeleteNetworkInterfacePermissionQuery,
    headers:
      ActionDeletenetworkinterfacepermissionModel.GET_DeleteNetworkInterfacePermissionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Deletes a permission for a network interface. By default, you cannot delete the permission if the account for which you're removing the permission has attached the network interface to an instance. However, you can force delete the permission, regardless of any attachment.",
      operationId: 'GET_DeleteNetworkInterfacePermission',
    },
  })
  .post('/#Action=DeleteNetworkInterfacePermission', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletenetworkinterfacepermissionModel.POST_DeleteNetworkInterfacePermissionQuery,
    headers:
      ActionDeletenetworkinterfacepermissionModel.POST_DeleteNetworkInterfacePermissionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Deletes a permission for a network interface. By default, you cannot delete the permission if the account for which you're removing the permission has attached the network interface to an instance. However, you can force delete the permission, regardless of any attachment.",
      operationId: 'POST_DeleteNetworkInterfacePermission',
    },
  })
