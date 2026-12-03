import { Elysia } from 'elysia'
import {
  DeletedFolderObjectSchema,
  ErrorSchema,
  FolderSchema,
  PagesLinkSchema,
} from '../../components/schemas'
import { FoldersModel } from './model'

export const folders = new Elysia()
  .model({
    DeletedFolderObject: DeletedFolderObjectSchema,
    Error: ErrorSchema,
    Folder: FolderSchema,
    PagesLink: PagesLinkSchema,
  })
  .get('/folders', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: FoldersModel.listFoldersQuery,
    headers: FoldersModel.listFoldersHeaders,
    response: { 200: FoldersModel.listFoldersResponse200, 401: 'Error' },
    detail: {
      tags: ['Folders'],
      summary: 'List all folders',
      description:
        'You can fetch a list of all folders for organizing content by making a GET request to `https://api.intercom.io/folders`.\n\nRequires the `read_articles_scope` or `read_write_articles_scope` OAuth scope.\n',
      operationId: 'listFolders',
    },
  })
  .post('/folders', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FoldersModel.createFolderHeaders,
    body: FoldersModel.createFolderBody,
    response: { 200: 'Folder', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Folders'],
      summary: 'Create a folder',
      description:
        'You can create a new folder for organizing content by making a POST request to `https://api.intercom.io/folders`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      operationId: 'createFolder',
    },
  })
  .get('/folders/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.retrieveFolderParams,
    headers: FoldersModel.retrieveFolderHeaders,
    response: { 200: 'Folder', 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Folders'],
      summary: 'Retrieve a folder',
      description:
        'You can fetch the details of a single folder by making a GET request to `https://api.intercom.io/folders/<id>`.\n\nRequires the `read_articles_scope` or `read_write_articles_scope` OAuth scope.\n',
      operationId: 'retrieveFolder',
    },
  })
  .put('/folders/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.updateFolderParams,
    headers: FoldersModel.updateFolderHeaders,
    body: FoldersModel.updateFolderBody,
    response: { 200: 'Folder', 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Folders'],
      summary: 'Update a folder',
      description:
        'You can update a folder by making a PUT request to `https://api.intercom.io/folders/<id>`.\n\nFields you leave out keep their current values. Send `parent_folder_id` as `null` to move the folder to the top level. Folder names longer than 191 characters are truncated.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      operationId: 'updateFolder',
    },
  })
  .delete('/folders/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FoldersModel.deleteFolderParams,
    headers: FoldersModel.deleteFolderHeaders,
    response: {
      200: 'DeletedFolderObject',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
    },
    detail: {
      tags: ['Folders'],
      summary: 'Delete a folder',
      description:
        'You can delete a folder (if it contains no content) by making a DELETE request to `https://api.intercom.io/folders/<id>`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      operationId: 'deleteFolder',
    },
  })
