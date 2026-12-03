import { Elysia, t } from 'elysia'
import { ActionDeletenetworkinterfaceModel } from './model'

export const actionDeletenetworkinterface = new Elysia()
  .get('/#Action=DeleteNetworkInterface', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletenetworkinterfaceModel.GET_DeleteNetworkInterfaceQuery,
    headers: ActionDeletenetworkinterfaceModel.GET_DeleteNetworkInterfaceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified network interface. You must detach the network interface before you can delete it.',
      operationId: 'GET_DeleteNetworkInterface',
    },
  })
  .post('/#Action=DeleteNetworkInterface', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletenetworkinterfaceModel.POST_DeleteNetworkInterfaceQuery,
    headers: ActionDeletenetworkinterfaceModel.POST_DeleteNetworkInterfaceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified network interface. You must detach the network interface before you can delete it.',
      operationId: 'POST_DeleteNetworkInterface',
    },
  })
