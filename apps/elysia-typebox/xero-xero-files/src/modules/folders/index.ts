import { Elysia, t } from 'elysia'
import { FolderSchema } from '../../components/schemas'
import { FoldersModel } from './model'

export const folders = new Elysia()
  .model({ Folder: FolderSchema })
  .get('/Folders', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: FoldersModel.getFoldersQuery,
    headers: FoldersModel.getFoldersHeaders,
    response: { 200: FoldersModel.getFoldersResponse200 },
    detail: {
      tags: ['Files'],
      summary: 'Retrieves folders',
      description: 'By passing in the appropriate options, you can search for available folders',
      operationId: 'getFolders',
      security: [{ OAuth2: ['files', 'files.read'] }],
    },
  })
  .post('/Folders', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FoldersModel.createFolderHeaders,
    body: 'Folder',
    response: { 200: 'Folder', 400: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Creates a new folder',
      description: 'By passing in the appropriate properties, you can create a new folder',
      operationId: 'createFolder',
      security: [{ OAuth2: ['files'] }],
    },
  })
  .get('/Folders/:FolderId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.getFolderParams,
    headers: FoldersModel.getFolderHeaders,
    response: { 200: 'Folder' },
    detail: {
      tags: ['Files'],
      summary: 'Retrieves specific folder by using a unique folder ID',
      description: 'By passing in the appropriate ID, you can search for specific folder',
      operationId: 'getFolder',
      security: [{ OAuth2: ['files', 'files.read'] }],
    },
  })
  .put('/Folders/:FolderId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.updateFolderParams,
    headers: FoldersModel.updateFolderHeaders,
    body: 'Folder',
    response: { 200: 'Folder', 400: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Updates an existing folder',
      description: 'By passing in the appropriate ID and properties, you can update a folder',
      operationId: 'updateFolder',
      security: [{ OAuth2: ['files'] }],
    },
  })
  .delete('/Folders/:FolderId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.deleteFolderParams,
    headers: FoldersModel.deleteFolderHeaders,
    response: { 204: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Deletes a folder',
      description: 'By passing in the appropriate ID, you can delete a folder',
      operationId: 'deleteFolder',
      security: [{ OAuth2: ['files'] }],
    },
  })
