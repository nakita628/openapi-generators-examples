import { Elysia, t } from 'elysia'
import { ClientsModel } from './model'

export const clients = new Elysia()
  .get('/clients/:client', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.get_clientsParams,
    response: {
      200: ClientsModel.get_clientsResponse200,
      401: ClientsModel.get_clientsResponse401,
    },
    detail: {
      tags: ['Client management'],
      summary: 'Get clients',
      description:
        '`{client}` is optional. If it is specified, it will result in only the requested client being returned. This parameter needs to be URI-encoded.\n\nValid combinations are:\n- `/api/clients` (all clients)\n- `/api/clients/my_client` (client identical to `my_client`)\n',
      operationId: 'get_clients',
    },
  })
  .put('/clients/:client', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.replace_clientParams,
    body: ClientsModel.replace_clientBody,
    response: {
      200: ClientsModel.replace_clientResponse200,
      400: ClientsModel.replace_clientResponse400,
      401: ClientsModel.replace_clientResponse401,
    },
    detail: {
      tags: ['Client management'],
      summary: 'Replace client',
      description:
        'Items may be updated by replacing them. `{client}` is required and needs to be URI-encoded.\n\nEnsure to send all the required parameters (such as `comment` or `groups`) to ensure these properties are retained.\nThe read-only fields `id` and `date_added` are preserved, `date_modified` is automatically updated on success.\n',
      operationId: 'replace_client',
    },
  })
  .delete('/clients/:client', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.delete_clientParams,
    response: {
      204: t.Void(),
      400: ClientsModel.delete_clientResponse400,
      401: ClientsModel.delete_clientResponse401,
      404: ClientsModel.delete_clientResponse404,
    },
    detail: {
      tags: ['Client management'],
      summary: 'Delete client',
      description:
        '*Note:* There will be no content on success. `{client}` is required and needs to be URI-encoded.\n',
      operationId: 'delete_client',
    },
  })
  .get('/clients', () => { throw new Error('Not implemented') }, {
    response: {
      200: ClientsModel.list_clientsResponse200,
      401: ClientsModel.list_clientsResponse401,
    },
    detail: {
      tags: ['Client management'],
      summary: 'List all clients',
      description:
        'Returns the full list of clients configured on your Pi-hole.\n\nThis is the collection form of `GET /api/clients/{client}` (see `get_clients`)\nand returns the same array schema without requiring a `{client}` path parameter.\n',
      operationId: 'list_clients',
    },
  })
  .post('/clients', ({ body }) => { throw new Error('Not implemented') }, {
    body: ClientsModel.add_clientBody,
    response: {
      201: ClientsModel.add_clientResponse201,
      400: ClientsModel.add_clientResponse400,
      401: ClientsModel.add_clientResponse401,
    },
    detail: {
      tags: ['Client management'],
      summary: 'Add new client',
      description:
        'Creates a new client in the `clients` object. The `{client}` itself is specified in the request body (POST JSON).\n\nClients may be described either by their IP addresses (IPv4 and IPv6 are supported),\nIP subnets (CIDR notation, like `192.168.2.0/24`), their MAC addresses (like `12:34:56:78:9A:BC`), by their hostnames (like `localhost`), or by the interface they are connected to (prefaced with a colon, like `:eth0`).\n\nNote that client recognition by IP addresses (incl. subnet ranges) is preferred over MAC address, host name or interface recognition as the two latter will only be available after some time.\nFurthermore, MAC address recognition only works for devices at most one networking hop away from your Pi-hole.\n\nOn success, a new resource is created at `/clients/{client}`.\n\nThe `database_error` with message `The item is already present` error indicates that this client already exists.\n',
      operationId: 'add_client',
    },
  })
  .get('/clients/_suggestions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClientsModel.get_client_suggestionsQuery,
    response: {
      200: ClientsModel.get_client_suggestionsResponse200,
      401: ClientsModel.get_client_suggestionsResponse401,
    },
    detail: {
      tags: ['Client management'],
      summary: 'Get client suggestions',
      description:
        'Returns a list of unconfigured clients that have been seen by Pi-hole. By default, this list is limited to 50 clients. Clients are ordered by when your Pi-hole has received the last query from this client (most recent first)\n',
      operationId: 'get_client_suggestions',
    },
  })
