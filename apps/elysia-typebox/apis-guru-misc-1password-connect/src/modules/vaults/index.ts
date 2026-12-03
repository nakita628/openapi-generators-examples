import { Elysia, t } from 'elysia'
import {
  ErrorResponseSchema,
  FieldSchema,
  FileSchema,
  FullItemSchema,
  GeneratorRecipeSchema,
  ItemSchema,
  PatchSchema,
  VaultSchema,
} from '../../components/schemas'
import { VaultsModel } from './model'

export const vaults = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    Field: FieldSchema,
    File: FileSchema,
    FullItem: FullItemSchema,
    GeneratorRecipe: GeneratorRecipeSchema,
    Item: ItemSchema,
    Patch: PatchSchema,
    Vault: VaultSchema,
  })
  .get('/vaults', ({ query }) => { throw new Error('Not implemented') }, {
    query: VaultsModel.GetVaultsQuery,
    response: { 200: VaultsModel.GetVaultsResponse200, 401: 'ErrorResponse' },
    detail: {
      tags: ['Vaults'],
      summary: 'Get all Vaults',
      operationId: 'GetVaults',
      security: [{ ConnectToken: [] }],
    },
  })
  .get('/vaults/:vaultUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: VaultsModel.GetVaultByIdParams,
    response: { 200: 'Vault', 401: 'ErrorResponse', 403: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: {
      tags: ['Vaults'],
      summary: 'Get Vault details and metadata',
      operationId: 'GetVaultById',
      security: [{ ConnectToken: [] }],
    },
  })
  .get('/vaults/:vaultUuid/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VaultsModel.GetVaultItemsParams,
    query: VaultsModel.GetVaultItemsQuery,
    response: {
      200: VaultsModel.GetVaultItemsResponse200,
      401: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['Items'],
      summary: 'Get all items for inside a Vault',
      operationId: 'GetVaultItems',
      security: [{ ConnectToken: [] }],
    },
  })
  .post('/vaults/:vaultUuid/items', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VaultsModel.CreateVaultItemParams,
    body: 'FullItem',
    response: {
      200: 'FullItem',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['Items'],
      summary: 'Create a new Item',
      operationId: 'CreateVaultItem',
      security: [{ ConnectToken: [] }],
    },
  })
  .get('/vaults/:vaultUuid/items/:itemUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: VaultsModel.GetVaultItemByIdParams,
    response: { 200: 'FullItem', 401: 'ErrorResponse', 403: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: {
      tags: ['Items'],
      summary: 'Get the details of an Item',
      operationId: 'GetVaultItemById',
      security: [{ ConnectToken: [] }],
    },
  })
  .put('/vaults/:vaultUuid/items/:itemUuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VaultsModel.UpdateVaultItemParams,
    body: 'FullItem',
    response: {
      200: 'FullItem',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['Items'],
      summary: 'Update an Item',
      operationId: 'UpdateVaultItem',
      security: [{ ConnectToken: [] }],
    },
  })
  .delete('/vaults/:vaultUuid/items/:itemUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: VaultsModel.DeleteVaultItemParams,
    response: { 204: t.Void(), 401: 'ErrorResponse', 403: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: {
      tags: ['Items'],
      summary: 'Delete an Item',
      operationId: 'DeleteVaultItem',
      security: [{ ConnectToken: [] }],
    },
  })
  .patch('/vaults/:vaultUuid/items/:itemUuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VaultsModel.PatchVaultItemParams,
    body: 'Patch',
    response: { 200: 'FullItem', 401: 'ErrorResponse', 403: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: {
      tags: ['Items'],
      summary: 'Update a subset of Item attributes',
      description:
        "Applies a modified [RFC6902 JSON Patch](https://tools.ietf.org/html/rfc6902) document to an Item or ItemField. This endpoint only supports `add`, `remove` and `replace` operations.\n\nWhen modifying a specific ItemField, the ItemField's ID in the `path` attribute of the operation object: `/fields/{fieldId}`\n",
      operationId: 'PatchVaultItem',
      security: [{ ConnectToken: [] }],
    },
  })
  .get('/vaults/:vaultUuid/items/:itemUuid/files', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VaultsModel.GetItemFilesParams,
    query: VaultsModel.GetItemFilesQuery,
    response: {
      200: VaultsModel.GetItemFilesResponse200,
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
    },
    detail: {
      tags: ['Files'],
      summary: 'Get all the files inside an Item',
      operationId: 'GetItemFiles',
      security: [{ ConnectToken: [] }],
    },
  })
  .get('/vaults/:vaultUuid/items/:itemUuid/files/:fileUuid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VaultsModel.GetDetailsOfFileByIdParams,
    query: VaultsModel.GetDetailsOfFileByIdQuery,
    response: {
      200: 'File',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      413: 'ErrorResponse',
    },
    detail: {
      tags: ['Files'],
      summary: 'Get the details of a File',
      operationId: 'GetDetailsOfFileById',
      security: [{ ConnectToken: [] }],
    },
  })
  .get('/vaults/:vaultUuid/items/:itemUuid/files/:fileUuid/content', ({ params }) => { throw new Error('Not implemented') }, {
    params: VaultsModel.DownloadFileByIDParams,
    response: { 200: t.Void(), 401: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: {
      tags: ['Files'],
      summary: 'Get the content of a File',
      operationId: 'DownloadFileByID',
      security: [{ ConnectToken: [] }],
    },
  })
