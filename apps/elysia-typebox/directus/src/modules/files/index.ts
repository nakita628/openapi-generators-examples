import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  FilesSchema,
  FoldersSchema,
  MetadataSchema,
  RolesSchema,
  UsersSchema,
} from '../../components/schemas'
import { FilesModel } from './model'

export const files = new Elysia()
  .model({
    Error: ErrorSchema,
    Files: FilesSchema,
    Folders: FoldersSchema,
    Metadata: MetadataSchema,
    Roles: RolesSchema,
    Users: UsersSchema,
  })
  .get('/files', ({ query }) => { throw new Error('Not implemented') }, {
    query: FilesModel.getFilesQuery,
    response: { 200: FilesModel.getFilesResponse200, 401: FilesModel.getFilesResponse401 },
    detail: {
      tags: ['Files'],
      summary: 'List Files',
      description: 'List the files.',
      operationId: 'getFiles',
    },
  })
  .post('/files', ({ body }) => { throw new Error('Not implemented') }, {
    body: FilesModel.createFileBody,
    response: { 200: FilesModel.createFileResponse200, 401: FilesModel.createFileResponse401 },
    detail: {
      tags: ['Files'],
      summary: 'Create a File',
      description: 'Create a new file',
      operationId: 'createFile',
    },
  })
  .delete('/files', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: FilesModel.deleteFilesResponse401 },
    detail: {
      tags: ['Files'],
      summary: 'Delete Multiple Files',
      description: 'Delete multiple existing files.',
      operationId: 'deleteFiles',
    },
  })
  .patch('/files', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: FilesModel.updateFilesQuery,
    body: FilesModel.updateFilesBody,
    response: { 200: FilesModel.updateFilesResponse200, 401: FilesModel.updateFilesResponse401 },
    detail: {
      tags: ['Files'],
      summary: 'Update Multiple Files',
      description: 'Update multiple files at the same time.',
      operationId: 'updateFiles',
    },
  })
  .get('/files/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.getFileParams,
    query: FilesModel.getFileQuery,
    response: { 200: FilesModel.getFileResponse200, 401: FilesModel.getFileResponse401 },
    detail: {
      tags: ['Files'],
      summary: 'Retrieve a Files',
      description: 'Retrieve a single file by unique identifier.',
      operationId: 'getFile',
    },
  })
  .delete('/files/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FilesModel.deleteFileParams,
    response: { 200: t.Void(), 401: FilesModel.deleteFileResponse401 },
    detail: {
      tags: ['Files'],
      summary: 'Delete a File',
      description: 'Delete an existing file.',
      operationId: 'deleteFile',
    },
  })
  .patch('/files/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.updateFileParams,
    query: FilesModel.updateFileQuery,
    body: FilesModel.updateFileBody,
    response: { 200: FilesModel.updateFileResponse200, 401: FilesModel.updateFileResponse401 },
    detail: {
      tags: ['Files'],
      summary: 'Update a File',
      description: "Update an existing file, and/or replace it's file contents.",
      operationId: 'updateFile',
    },
  })
