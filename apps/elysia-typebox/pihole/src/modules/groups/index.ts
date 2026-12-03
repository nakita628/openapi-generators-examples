import { Elysia, t } from 'elysia'
import { GroupsModel } from './model'

export const groups = new Elysia()
  .get('/groups/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.get_groupsParams,
    response: { 200: GroupsModel.get_groupsResponse200, 401: GroupsModel.get_groupsResponse401 },
    detail: {
      tags: ['Group management'],
      summary: 'Get groups',
      description:
        '`{name}` is optional. Specifying it will result in only the requested group being returned.\n\nValid combinations are:\n- `/api/groups` (all groups)\n- `/api/groups/my_group` (group identical to `my_group`)\n',
      operationId: 'get_groups',
    },
  })
  .put('/groups/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.replace_groupParams,
    body: GroupsModel.replace_groupBody,
    response: {
      200: GroupsModel.replace_groupResponse200,
      400: GroupsModel.replace_groupResponse400,
      401: GroupsModel.replace_groupResponse401,
    },
    detail: {
      tags: ['Group management'],
      summary: 'Replace group',
      description:
        'Items may be updated by replacing them. `{name}` is required.\n\nEnsure to send all the required parameters (such as `comment`) to ensure these properties are retained.\nBy specifying a different `name`, the group with the former name as specified in the URI will be renamed.\nThe read-only fields `id` and `date_added` are preserved, `date_modified` is automatically updated on success.\n',
      operationId: 'replace_group',
    },
  })
  .delete('/groups/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.delete_groupParams,
    response: {
      204: t.Void(),
      400: GroupsModel.delete_groupResponse400,
      401: GroupsModel.delete_groupResponse401,
      404: GroupsModel.delete_groupResponse404,
    },
    detail: {
      tags: ['Group management'],
      summary: 'Delete group',
      description: '*Note:* There will be no content on success.\n',
      operationId: 'delete_group',
    },
  })
  .get('/groups', () => { throw new Error('Not implemented') }, {
    response: { 200: GroupsModel.list_groupsResponse200, 401: GroupsModel.list_groupsResponse401 },
    detail: {
      tags: ['Group management'],
      summary: 'List all groups',
      description:
        'Returns the full list of groups configured on your Pi-hole.\n\nThis is the collection form of `GET /api/groups/{name}` (see `get_groups`)\nand returns the same array schema without requiring a `{name}` path parameter.\n',
      operationId: 'list_groups',
    },
  })
  .post('/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: GroupsModel.add_groupBody,
    response: {
      201: GroupsModel.add_groupResponse201,
      400: GroupsModel.add_groupResponse400,
      401: GroupsModel.add_groupResponse401,
    },
    detail: {
      tags: ['Group management'],
      summary: 'Add new group',
      description:
        'Creates a new group in the `groups` object. The `{group}` itself is specified in the request body (POST JSON).\n\nOn success, a new resource is created at `/groups/{name}`.\n\nThe `database_error` with message `The item is already present` error indicates that a group with the same name already exists.\n',
      operationId: 'add_group',
    },
  })
