import { Elysia, t } from 'elysia'
import { BooleanSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionModifyclientvpnendpointModel } from './model'

export const actionModifyclientvpnendpoint = new Elysia()
  .model({ Boolean: BooleanSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=ModifyClientVpnEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyclientvpnendpointModel.GET_ModifyClientVpnEndpointQuery,
    headers: ActionModifyclientvpnendpointModel.GET_ModifyClientVpnEndpointHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies the specified Client VPN endpoint. Modifying the DNS server resets existing client connections.',
      operationId: 'GET_ModifyClientVpnEndpoint',
    },
  })
  .post('/#Action=ModifyClientVpnEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyclientvpnendpointModel.POST_ModifyClientVpnEndpointQuery,
    headers: ActionModifyclientvpnendpointModel.POST_ModifyClientVpnEndpointHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies the specified Client VPN endpoint. Modifying the DNS server resets existing client connections.',
      operationId: 'POST_ModifyClientVpnEndpoint',
    },
  })
