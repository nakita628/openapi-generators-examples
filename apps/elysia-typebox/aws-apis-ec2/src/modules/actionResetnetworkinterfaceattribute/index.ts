import { Elysia, t } from 'elysia'
import { ActionResetnetworkinterfaceattributeModel } from './model'

export const actionResetnetworkinterfaceattribute = new Elysia()
  .get('/#Action=ResetNetworkInterfaceAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResetnetworkinterfaceattributeModel.GET_ResetNetworkInterfaceAttributeQuery,
    headers: ActionResetnetworkinterfaceattributeModel.GET_ResetNetworkInterfaceAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Resets a network interface attribute. You can specify only one attribute at a time.',
      operationId: 'GET_ResetNetworkInterfaceAttribute',
    },
  })
  .post('/#Action=ResetNetworkInterfaceAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResetnetworkinterfaceattributeModel.POST_ResetNetworkInterfaceAttributeQuery,
    headers: ActionResetnetworkinterfaceattributeModel.POST_ResetNetworkInterfaceAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Resets a network interface attribute. You can specify only one attribute at a time.',
      operationId: 'POST_ResetNetworkInterfaceAttribute',
    },
  })
