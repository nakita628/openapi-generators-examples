import { Elysia } from 'elysia'
import {
  DeleteFileResponseSchema,
  ListFilesResponseSchema,
  OpenAIFileSchema,
} from '../../components/schemas'
import { FilesModel } from './model'

export const files = new Elysia()
  .model({
    DeleteFileResponse: DeleteFileResponseSchema,
    ListFilesResponse: ListFilesResponseSchema,
    OpenAIFile: OpenAIFileSchema,
  })
  .get('/files', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListFilesResponse' },
    detail: {
      tags: ['OpenAI'],
      summary: "Returns a list of files that belong to the user's organization.",
      operationId: 'listFiles',
    },
  })
  .post('/files', ({ body }) => { throw new Error('Not implemented') }, {
    body: FilesModel.createFileBody,
    response: { 200: 'OpenAIFile' },
    detail: {
      tags: ['OpenAI'],
      summary:
        'Upload a file that contains document(s) to be used across various endpoints/features. Currently, the size of all the files uploaded by one organization can be up to 1 GB. Please contact us if you need to increase the storage limit.\n',
      operationId: 'createFile',
    },
  })
  .get('/files/:file_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FilesModel.retrieveFileParams,
    response: { 200: 'OpenAIFile' },
    detail: {
      tags: ['OpenAI'],
      summary: 'Returns information about a specific file.',
      operationId: 'retrieveFile',
    },
  })
  .delete('/files/:file_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FilesModel.deleteFileParams,
    response: { 200: 'DeleteFileResponse' },
    detail: { tags: ['OpenAI'], summary: 'Delete a file.', operationId: 'deleteFile' },
  })
  .get('/files/:file_id/content', ({ params }) => { throw new Error('Not implemented') }, {
    params: FilesModel.downloadFileParams,
    response: { 200: FilesModel.downloadFileResponse200 },
    detail: {
      tags: ['OpenAI'],
      summary: 'Returns the contents of the specified file',
      operationId: 'downloadFile',
    },
  })
