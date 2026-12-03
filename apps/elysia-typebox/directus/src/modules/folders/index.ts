import { Elysia, t } from 'elysia'
import { ErrorSchema, FoldersSchema, MetadataSchema } from '../../components/schemas'
import { FoldersModel } from './model'

export const folders = new Elysia()
  .model({ Error: ErrorSchema, Folders: FoldersSchema, Metadata: MetadataSchema })
  .get('/folders', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoldersModel.getFoldersQuery,
    response: {
      200: FoldersModel.getFoldersResponse200,
      401: FoldersModel.getFoldersResponse401,
      404: FoldersModel.getFoldersResponse404,
    },
    detail: {
      tags: ['Folders'],
      summary: 'List Folders',
      description: 'List the folders.',
      operationId: 'getFolders',
    },
  })
  .post('/folders', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: FoldersModel.createFolderQuery,
    body: FoldersModel.createFolderBody,
    response: {
      200: FoldersModel.createFolderResponse200,
      401: FoldersModel.createFolderResponse401,
      404: FoldersModel.createFolderResponse404,
    },
    detail: {
      tags: ['Folders'],
      summary: 'Create a Folder',
      description: 'Create a new folder.',
      operationId: 'createFolder',
    },
  })
  .delete('/folders', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: FoldersModel.deleteFoldersResponse401 },
    detail: {
      tags: ['Folders'],
      summary: 'Delete Multiple Folders',
      description: 'Delete multiple existing folders.',
      operationId: 'deleteFolders',
    },
  })
  .patch('/folders', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: FoldersModel.updateFoldersQuery,
    body: FoldersModel.updateFoldersBody,
    response: {
      200: FoldersModel.updateFoldersResponse200,
      401: FoldersModel.updateFoldersResponse401,
    },
    detail: {
      tags: ['Folders'],
      summary: 'Update Multiple Folders',
      description: 'Update multiple folders at the same time.',
      operationId: 'updateFolders',
    },
  })
  .get('/folders/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.getFolderParams,
    query: FoldersModel.getFolderQuery,
    response: {
      200: FoldersModel.getFolderResponse200,
      401: FoldersModel.getFolderResponse401,
      404: FoldersModel.getFolderResponse404,
    },
    detail: {
      tags: ['Folders'],
      summary: 'Retrieve a Folder',
      description: 'Retrieve a single folder by unique identifier.',
      operationId: 'getFolder',
    },
  })
  .delete('/folders/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.deleteFolderParams,
    response: {
      200: t.Void(),
      401: FoldersModel.deleteFolderResponse401,
      404: FoldersModel.deleteFolderResponse404,
    },
    detail: {
      tags: ['Folders'],
      summary: 'Delete a Folder',
      description: 'Delete an existing folder',
      operationId: 'deleteFolder',
    },
  })
  .patch('/folders/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.updateFolderParams,
    query: FoldersModel.updateFolderQuery,
    body: FoldersModel.updateFolderBody,
    response: {
      200: FoldersModel.updateFolderResponse200,
      401: FoldersModel.updateFolderResponse401,
      404: FoldersModel.updateFolderResponse404,
    },
    detail: {
      tags: ['Folders'],
      summary: 'Update a Folder',
      description: 'Update an existing folder',
      operationId: 'updateFolder',
    },
  })
