import { Elysia, t } from 'elysia'
import { ActionDetachnetworkinterfaceModel } from './model'

export const actionDetachnetworkinterface = new Elysia()
  .get('/#Action=DetachNetworkInterface', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDetachnetworkinterfaceModel.GET_DetachNetworkInterfaceQuery,
    headers: ActionDetachnetworkinterfaceModel.GET_DetachNetworkInterfaceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Detaches a network interface from an instance.',
      operationId: 'GET_DetachNetworkInterface',
    },
  })
  .post('/#Action=DetachNetworkInterface', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDetachnetworkinterfaceModel.POST_DetachNetworkInterfaceQuery,
    headers: ActionDetachnetworkinterfaceModel.POST_DetachNetworkInterfaceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Detaches a network interface from an instance.',
      operationId: 'POST_DetachNetworkInterface',
    },
  })
