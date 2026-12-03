import { Elysia } from 'elysia'
import {
  ApiResponseSchema,
  CollectionAliasSchema,
  CollectionAliasSchemaSchema,
  CollectionAliasesResponseSchema,
} from '../../components/schemas'
import { AliasesModel } from './model'

export const aliases = new Elysia()
  .model({
    ApiResponse: ApiResponseSchema,
    CollectionAlias: CollectionAliasSchema,
    CollectionAliasSchema: CollectionAliasSchemaSchema,
    CollectionAliasesResponse: CollectionAliasesResponseSchema,
  })
  .get('/aliases', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CollectionAliasesResponse' },
    detail: {
      tags: ['collections'],
      summary: 'List all aliases',
      description: 'List all aliases and the corresponding collections that they map to.',
      operationId: 'getAliases',
    },
  })
  .get('/aliases/:aliasName', ({ params }) => { throw new Error('Not implemented') }, {
    params: AliasesModel.getAliasParams,
    response: { 200: 'CollectionAlias', 404: 'ApiResponse' },
    detail: {
      tags: ['collections'],
      summary: 'Retrieve an alias',
      description: 'Find out which collection an alias points to by fetching it',
      operationId: 'getAlias',
    },
  })
  .put('/aliases/:aliasName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AliasesModel.upsertAliasParams,
    body: 'CollectionAliasSchema',
    response: { 200: 'CollectionAlias', 400: 'ApiResponse', 404: 'ApiResponse' },
    detail: {
      tags: ['collections'],
      summary: 'Create or update a collection alias',
      description:
        "Create or update a collection alias. An alias is a virtual collection name that points to a real collection. If you're familiar with symbolic links on Linux, it's very similar to that. Aliases are useful when you want to reindex your data in the background on a new collection and switch your application to it without any changes to your code.",
      operationId: 'upsertAlias',
    },
  })
  .delete('/aliases/:aliasName', ({ params }) => { throw new Error('Not implemented') }, {
    params: AliasesModel.deleteAliasParams,
    response: { 200: 'CollectionAlias', 404: 'ApiResponse' },
    detail: { tags: ['collections'], summary: 'Delete an alias', operationId: 'deleteAlias' },
  })
