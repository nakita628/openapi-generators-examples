import { Elysia, t } from 'elysia'
import { ActionDeleteclientvpnrouteModel } from './model'

export const actionDeleteclientvpnroute = new Elysia()
  .get('/#Action=DeleteClientVpnRoute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteclientvpnrouteModel.GET_DeleteClientVpnRouteQuery,
    headers: ActionDeleteclientvpnrouteModel.GET_DeleteClientVpnRouteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes a route from a Client VPN endpoint. You can only delete routes that you manually added using the <b>CreateClientVpnRoute</b> action. You cannot delete routes that were automatically added when associating a subnet. To remove routes that have been automatically added, disassociate the target subnet from the Client VPN endpoint.',
      operationId: 'GET_DeleteClientVpnRoute',
    },
  })
  .post('/#Action=DeleteClientVpnRoute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteclientvpnrouteModel.POST_DeleteClientVpnRouteQuery,
    headers: ActionDeleteclientvpnrouteModel.POST_DeleteClientVpnRouteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes a route from a Client VPN endpoint. You can only delete routes that you manually added using the <b>CreateClientVpnRoute</b> action. You cannot delete routes that were automatically added when associating a subnet. To remove routes that have been automatically added, disassociate the target subnet from the Client VPN endpoint.',
      operationId: 'POST_DeleteClientVpnRoute',
    },
  })
