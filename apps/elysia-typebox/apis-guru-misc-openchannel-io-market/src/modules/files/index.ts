import { Elysia, t } from 'elysia'
import { FilesModel } from './model'

export const files = new Elysia()
  .get('/files', ({ query }) => { throw new Error('Not implemented') }, {
    query: FilesModel.getFilesQuery,
    response: { 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['files : Upload files '],
      summary: 'Returns a paginated list of files',
      operationId: 'getFiles',
    },
  })
  .post('/files', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: FilesModel.postFilesQuery,
    body: FilesModel.postFilesBody,
    response: { 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['files : Upload files '],
      summary: 'Uploads a file.',
      description:
        '- WARNING: File URLs or fileIds must be stored somewhere within the customData field for an app, review, developer or user. Unused files will be removed after a few days. \n- This method is called on behalf of a developer.\n',
      operationId: 'postFiles',
    },
  })
  .get('/files/byIdOrUrl', ({ query }) => { throw new Error('Not implemented') }, {
    query: FilesModel.getFilesByIdOrUrlQuery,
    response: { 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['files : Upload files '],
      summary: 'Get the details for a file.',
      operationId: 'getFilesByIdOrUrl',
    },
  })
  .get('/files/download', ({ query }) => { throw new Error('Not implemented') }, {
    query: FilesModel.getFilesDownloadQuery,
    response: { 400: t.Void(), 404: t.Void(), default: t.Void() },
    detail: {
      tags: ['files : Upload files '],
      summary:
        'A signed URL for downloading a private file can be returned by providing the fileId.',
      operationId: 'getFilesDownload',
    },
  })
  .post('/files/url', ({ query }) => { throw new Error('Not implemented') }, {
    query: FilesModel.postFilesUrlQuery,
    response: { 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['files : Upload files '],
      summary: 'Uploads a file from a URL',
      description:
        '- WARNING: File URLs or fileIds must be stored somewhere within the customData field for an app, review, developer or user. Unused files will be removed after a few days.\n- This method is called on behalf of a developer.\n',
      operationId: 'postFilesUrl',
    },
  })
