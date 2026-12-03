import { Elysia, t } from 'elysia'
import {
  AssociationSchema,
  FileObjectSchema,
  FilesSchema,
  ObjectGroupSchema,
  ObjectTypeSchema,
  UserSchema,
} from '../../components/schemas'
import { FilesModel } from './model'

export const files = new Elysia()
  .model({
    Association: AssociationSchema,
    FileObject: FileObjectSchema,
    Files: FilesSchema,
    ObjectGroup: ObjectGroupSchema,
    ObjectType: ObjectTypeSchema,
    User: UserSchema,
  })
  .get('/Files', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: FilesModel.getFilesQuery,
    headers: FilesModel.getFilesHeaders,
    response: { 200: 'Files' },
    detail: {
      tags: ['Files'],
      summary: 'Retrieves files',
      operationId: 'getFiles',
      security: [{ OAuth2: ['files', 'files.read'] }],
    },
  })
  .post('/Files', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FilesModel.uploadFileHeaders,
    body: FilesModel.uploadFileBody,
    response: { 201: 'FileObject', 400: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Uploads a File to the inbox',
      operationId: 'uploadFile',
      security: [{ OAuth2: ['files'] }],
    },
  })
  .get('/Files/:FolderId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FilesModel.getFileParams,
    headers: FilesModel.getFileHeaders,
    response: { 200: 'FileObject' },
    detail: {
      tags: ['Files'],
      summary: 'Retrieves a file by a unique file ID',
      operationId: 'getFile',
      security: [{ OAuth2: ['files', 'files.read'] }],
    },
  })
  .put('/Files/:FolderId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.updateFileParams,
    headers: FilesModel.updateFileHeaders,
    body: 'FileObject',
    response: { 200: 'FileObject', 400: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Update a file',
      description: 'Updates file properties of a single file',
      operationId: 'updateFile',
      security: [{ OAuth2: ['files'] }],
    },
  })
  .delete('/Files/:FolderId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FilesModel.deleteFileParams,
    headers: FilesModel.deleteFileHeaders,
    response: { 204: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Deletes a specific file',
      description: 'Delete a specific file',
      operationId: 'deleteFile',
      security: [{ OAuth2: ['files'] }],
    },
  })
  .post('/Files/:FolderId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.uploadFileToFolderParams,
    headers: FilesModel.uploadFileToFolderHeaders,
    body: FilesModel.uploadFileToFolderBody,
    response: { 201: 'FileObject', 400: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Uploads a File to a specific folder',
      operationId: 'uploadFileToFolder',
      security: [{ OAuth2: ['files'] }],
    },
  })
  .get('/Files/:FolderId/Content', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FilesModel.getFileContentParams,
    headers: FilesModel.getFileContentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Retrieves the content of a specific file',
      description: 'By passing in the appropriate options, retrieve data for specific file',
      operationId: 'getFileContent',
      security: [{ OAuth2: ['files', 'files.read'] }],
    },
  })
  .get('/Files/:FolderId/Associations', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FilesModel.getFileAssociationsParams,
    headers: FilesModel.getFileAssociationsHeaders,
    response: { 200: FilesModel.getFileAssociationsResponse200 },
    detail: {
      tags: ['Files'],
      summary: 'Retrieves a specific file associations',
      description: 'By passing in the appropriate options, \n',
      operationId: 'getFileAssociations',
      security: [{ OAuth2: ['files', 'files.read'] }],
    },
  })
  .post('/Files/:FolderId/Associations', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.createFileAssociationParams,
    headers: FilesModel.createFileAssociationHeaders,
    body: 'Association',
    response: { 201: 'Association', 400: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Creates a new file association',
      description: 'By passing in the appropriate options, you can create a new folder',
      operationId: 'createFileAssociation',
      security: [{ OAuth2: ['files'] }],
    },
  })
  .delete('/Files/:FolderId/Associations/:ObjectId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FilesModel.deleteFileAssociationParams,
    headers: FilesModel.deleteFileAssociationHeaders,
    response: { 204: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Deletes an existing file association',
      description: 'By passing in the appropriate options, you can create a new folder',
      operationId: 'deleteFileAssociation',
      security: [{ OAuth2: ['files'] }],
    },
  })
