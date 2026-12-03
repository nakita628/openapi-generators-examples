import { Elysia, t } from 'elysia'
import { BooleanSchema, EnaSrdUdpSpecificationSchema } from '../../components/schemas'
import { ActionAttachnetworkinterfaceModel } from './model'

export const actionAttachnetworkinterface = new Elysia()
  .model({ Boolean: BooleanSchema, EnaSrdUdpSpecification: EnaSrdUdpSpecificationSchema })
  .get('/#Action=AttachNetworkInterface', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAttachnetworkinterfaceModel.GET_AttachNetworkInterfaceQuery,
    headers: ActionAttachnetworkinterfaceModel.GET_AttachNetworkInterfaceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Attaches a network interface to an instance.',
      operationId: 'GET_AttachNetworkInterface',
    },
  })
  .post('/#Action=AttachNetworkInterface', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAttachnetworkinterfaceModel.POST_AttachNetworkInterfaceQuery,
    headers: ActionAttachnetworkinterfaceModel.POST_AttachNetworkInterfaceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Attaches a network interface to an instance.',
      operationId: 'POST_AttachNetworkInterface',
    },
  })
