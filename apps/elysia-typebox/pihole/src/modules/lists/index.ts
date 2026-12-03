import { Elysia, t } from 'elysia'
import { ListsModel } from './model'

export const lists = new Elysia()
  .get('/lists/:list', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListsModel.get_listsParams,
    response: { 200: ListsModel.get_listsResponse200, 401: ListsModel.get_listsResponse401 },
    detail: {
      tags: ['List management'],
      summary: 'Get lists',
      description:
        '`{list}` is optional. Specifying it will result in only the requested list being returned.\n\nValid combinations are:\n- `/api/lists` (all lists)\n- `/api/lists/my_list` (list identical to `my_list`)\n',
      operationId: 'get_lists',
    },
  })
  .put('/lists/:list', ({ body }) => { throw new Error('Not implemented') }, {
    body: ListsModel.replace_listsBody,
    response: {
      200: ListsModel.replace_listsResponse200,
      400: ListsModel.replace_listsResponse400,
      401: ListsModel.replace_listsResponse401,
    },
    detail: {
      tags: ['List management'],
      summary: 'Replace list',
      description:
        'Items may be updated by replacing them. `{list}` and `{listtype}` are required.\n\nEnsure to send all the required parameters (such as `comment`) to ensure these properties are retained.\nThe read-only fields `id` and `date_added` are preserved, `date_modified` is automatically updated on success.\n',
      operationId: 'replace_lists',
    },
  })
  .delete('/lists/:list', () => { throw new Error('Not implemented') }, {
    response: {
      204: t.Void(),
      400: ListsModel.delete_listsResponse400,
      401: ListsModel.delete_listsResponse401,
      404: ListsModel.delete_listsResponse404,
    },
    detail: {
      tags: ['List management'],
      summary: 'Delete list',
      description:
        '`{list}` and `{listtype}` are required.\n*Note:* There will be no content on success.\n',
      operationId: 'delete_lists',
    },
  })
  .get('/lists', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListsModel.list_listsQuery,
    response: { 200: ListsModel.list_listsResponse200, 401: ListsModel.list_listsResponse401 },
    detail: {
      tags: ['List management'],
      summary: 'List all lists',
      description:
        'Returns the full list of subscribed lists configured on your Pi-hole.\n\nThis is the collection form of `GET /api/lists/{list}` (see `get_lists`)\nand returns the same array schema without requiring a `{list}` path parameter.\n',
      operationId: 'list_lists',
    },
  })
  .post('/lists', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ListsModel.add_listQuery,
    body: ListsModel.add_listBody,
    response: {
      201: ListsModel.add_listResponse201,
      400: ListsModel.add_listResponse400,
      401: ListsModel.add_listResponse401,
    },
    detail: {
      tags: ['List management'],
      summary: 'Add new list',
      description:
        'Creates a new list in the `lists` object. The `{list}` itself is specified in the request body (POST JSON).\n\nlists may be described either by their IP addresses (IPv4 and IPv6 are supported),\nIP subnets (CIDR notation, like `192.168.2.0/24`), their MAC addresses (like `12:34:56:78:9A:BC`), by their hostnames (like `localhost`), or by the interface they are connected to (prefaced with a colon, like `:eth0`).</p>\n\nNote that list recognition by IP addresses (incl. subnet ranges) is preferred over MAC address, host name or interface recognition as the two latter will only be available after some time.\nFurthermore, MAC address recognition only works for devices at most one networking hop away from your Pi-hole.\n\nOn success, a new resource is created at `/lists/{list}`.\n\nThe `database_error` with message `The item is already present` error indicates that this list already exists.\n',
      operationId: 'add_list',
    },
  })
