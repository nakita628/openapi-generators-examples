import { Elysia } from 'elysia'
import {
  CollectionInfoSchema,
  ErrorSchema,
  PluginCollectionSchema,
  PluginCollectionItemSchema,
} from '../../components/schemas'
import { PluginsModel } from './model'

export const plugins = new Elysia()
  .model({
    CollectionInfo: CollectionInfoSchema,
    Error: ErrorSchema,
    PluginCollection: PluginCollectionSchema,
    PluginCollectionItem: PluginCollectionItemSchema,
  })
  .get('/plugins', ({ query }) => { throw new Error('Not implemented') }, {
    query: PluginsModel.get_pluginsQuery,
    response: { 200: 'PluginCollection', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Plugin'],
      summary: 'Get a list of loaded plugins',
      description: 'Get a list of loaded plugins.\n\n*New in version 2.1.0*\n',
      operationId: 'get_plugins',
    },
  })
