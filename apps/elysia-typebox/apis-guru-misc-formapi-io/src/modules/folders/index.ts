import { Elysia, t } from 'elysia'
import { AuthenticationErrorSchema, ErrorSchema } from '../../components/schemas'
import { FoldersModel } from './model'

export const folders = new Elysia()
  .model({ AuthenticationError: AuthenticationErrorSchema, Error: ErrorSchema })
  .get('/folders', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoldersModel.listFoldersQuery,
    response: { 200: FoldersModel.listFoldersResponse200, 401: 'AuthenticationError' },
    detail: {
      tags: ['PDF'],
      summary: 'Get a list of all folders',
      operationId: 'listFolders',
      security: [{ api_token_basic: [] }],
    },
  })
  .post('/folders', ({ body }) => { throw new Error('Not implemented') }, {
    body: FoldersModel.createFolderBody,
    response: {
      200: FoldersModel.createFolderResponse200,
      401: 'AuthenticationError',
      404: 'Error',
      422: FoldersModel.createFolderResponse422,
    },
    detail: {
      tags: ['PDF'],
      summary: 'Create a folder',
      operationId: 'createFolder',
      security: [{ api_token_basic: [] }],
    },
  })
  .delete('/folders/:folder_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.deleteFolderParams,
    response: {
      200: FoldersModel.deleteFolderResponse200,
      401: 'AuthenticationError',
      404: 'Error',
      422: 'Error',
    },
    detail: {
      tags: ['PDF'],
      summary: 'Delete a folder',
      operationId: 'deleteFolder',
      security: [{ api_token_basic: [] }],
    },
  })
  .post('/folders/:folder_id/move', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.moveFolderToFolderParams,
    body: FoldersModel.moveFolderToFolderBody,
    response: {
      200: FoldersModel.moveFolderToFolderResponse200,
      401: 'AuthenticationError',
      404: 'Error',
    },
    detail: {
      tags: ['PDF'],
      summary: 'Move a folder',
      operationId: 'moveFolderToFolder',
      security: [{ api_token_basic: [] }],
    },
  })
  .post('/folders/:folder_id/rename', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.renameFolderParams,
    body: FoldersModel.renameFolderBody,
    response: { 200: t.Void(), 401: 'AuthenticationError', 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['PDF'],
      summary: 'Rename a folder',
      operationId: 'renameFolder',
      security: [{ api_token_basic: [] }],
    },
  })
