import { Elysia, t } from 'elysia'
import { ConfigModel } from './model'

export const config = new Elysia()
  .get('/config', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConfigModel.get_configQuery,
    response: { 200: ConfigModel.get_configResponse200, 401: ConfigModel.get_configResponse401 },
    detail: {
      tags: ['Pi-hole configuration'],
      summary: 'Get current configuration of your Pi-hole',
      description: 'This API hook returns infos about the config of your Pi-hole.\n',
      operationId: 'get_config',
    },
  })
  .patch('/config', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ConfigModel.patch_configQuery,
    body: ConfigModel.patch_configBody,
    response: {
      200: ConfigModel.patch_configResponse200,
      401: ConfigModel.patch_configResponse401,
    },
    detail: {
      tags: ['Pi-hole configuration'],
      summary: 'Change configuration of your Pi-hole',
      description:
        'This API hook allows to modify the config of your Pi-hole. This endpoint supports changing multiple properties at once when you specify several in the payload. See examples below.\n',
      operationId: 'patch_config',
    },
  })
  .get('/config/_properties', () => { throw new Error('Not implemented') }, {
    response: {
      200: ConfigModel.get_config_propsResponse200,
      401: ConfigModel.get_config_propsResponse401,
    },
    detail: {
      tags: ['Pi-hole configuration'],
      summary: 'Get special properties of your Pi-hole configuration',
      description:
        'This API hook returns a list of special properties in your Pi-hole configuration.\n',
      operationId: 'get_config_props',
    },
  })
  .get('/config/:element', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConfigModel.get_config_elemParams,
    response: {
      200: ConfigModel.get_config_elemResponse200,
      401: ConfigModel.get_config_elemResponse401,
    },
    detail: {
      tags: ['Pi-hole configuration'],
      summary: 'Get specific part of current configuration of your Pi-hole',
      description:
        "This API hook returns infos about the requested subset of your Pi-hole's configuration.\nThe response will be a filtered JSON object and a subset of the full `GET /config` response.\n",
      operationId: 'get_config_elem',
    },
  })
  .put('/config/:element/:value', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConfigModel.add_array_itemParams,
    response: {
      201: t.Void(),
      400: ConfigModel.add_array_itemResponse400,
      401: ConfigModel.add_array_itemResponse401,
    },
    detail: {
      tags: ['Pi-hole configuration'],
      summary: 'Add config array item',
      description: '*Note:* There will be no content on success.\n',
      operationId: 'add_array_item',
    },
  })
  .delete('/config/:element/:value', () => { throw new Error('Not implemented') }, {
    response: {
      204: t.Void(),
      400: ConfigModel.delete_array_itemResponse400,
      401: ConfigModel.delete_array_itemResponse401,
      404: ConfigModel.delete_array_itemResponse404,
    },
    detail: {
      tags: ['Pi-hole configuration'],
      summary: 'Delete config array item',
      description: '*Note:* There will be no content on success.\n',
      operationId: 'delete_array_item',
    },
  })
