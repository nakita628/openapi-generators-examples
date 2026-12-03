import { Elysia, t } from 'elysia'
import { ActionDeleteclientvpnendpointModel } from './model'

export const actionDeleteclientvpnendpoint = new Elysia()
  .get('/#Action=DeleteClientVpnEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteclientvpnendpointModel.GET_DeleteClientVpnEndpointQuery,
    headers: ActionDeleteclientvpnendpointModel.GET_DeleteClientVpnEndpointHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified Client VPN endpoint. You must disassociate all target networks before you can delete a Client VPN endpoint.',
      operationId: 'GET_DeleteClientVpnEndpoint',
    },
  })
  .post('/#Action=DeleteClientVpnEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteclientvpnendpointModel.POST_DeleteClientVpnEndpointQuery,
    headers: ActionDeleteclientvpnendpointModel.POST_DeleteClientVpnEndpointHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified Client VPN endpoint. You must disassociate all target networks before you can delete a Client VPN endpoint.',
      operationId: 'POST_DeleteClientVpnEndpoint',
    },
  })
