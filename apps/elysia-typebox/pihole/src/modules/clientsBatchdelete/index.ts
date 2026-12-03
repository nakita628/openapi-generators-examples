import { Elysia, t } from 'elysia'
import { ClientsBatchdeleteModel } from './model'

export const clientsBatchdelete = new Elysia().post('/clients:batchDelete', ({ body }) => { throw new Error('Not implemented') }, {
  body: ClientsBatchdeleteModel.batchDelete_clientsBody,
  response: {
    204: t.Void(),
    400: ClientsBatchdeleteModel.batchDelete_clientsResponse400,
    401: ClientsBatchdeleteModel.batchDelete_clientsResponse401,
    404: ClientsBatchdeleteModel.batchDelete_clientsResponse404,
  },
  detail: {
    tags: ['Client management'],
    summary: 'Delete multiple clients',
    description:
      'Deletes multiple clients in the `clients` object. The `{client}`s themselves are specified in the request body (POST JSON).\n\nClients may be described either by their IP addresses (IPv4 and IPv6 are supported),\nIP subnets (CIDR notation, like `192.168.2.0/24`), their MAC addresses (like `12:34:56:78:9A:BC`), by their hostnames (like `localhost`), or by the interface they are connected to (prefaced with a colon, like `:eth0`).</p>\n\n*Note:* There will be no content on success.\n',
    operationId: 'batchDelete_clients',
  },
})
