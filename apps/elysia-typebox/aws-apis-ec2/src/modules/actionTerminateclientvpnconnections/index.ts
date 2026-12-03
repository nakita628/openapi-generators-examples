import { Elysia, t } from 'elysia'
import { ActionTerminateclientvpnconnectionsModel } from './model'

export const actionTerminateclientvpnconnections = new Elysia()
  .get('/#Action=TerminateClientVpnConnections', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionTerminateclientvpnconnectionsModel.GET_TerminateClientVpnConnectionsQuery,
    headers: ActionTerminateclientvpnconnectionsModel.GET_TerminateClientVpnConnectionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Terminates active Client VPN endpoint connections. This action can be used to terminate a specific client connection, or up to five connections established by a specific user.',
      operationId: 'GET_TerminateClientVpnConnections',
    },
  })
  .post('/#Action=TerminateClientVpnConnections', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionTerminateclientvpnconnectionsModel.POST_TerminateClientVpnConnectionsQuery,
    headers: ActionTerminateclientvpnconnectionsModel.POST_TerminateClientVpnConnectionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Terminates active Client VPN endpoint connections. This action can be used to terminate a specific client connection, or up to five connections established by a specific user.',
      operationId: 'POST_TerminateClientVpnConnections',
    },
  })
