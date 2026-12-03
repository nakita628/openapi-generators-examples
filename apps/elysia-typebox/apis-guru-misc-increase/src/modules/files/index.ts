import { Elysia } from 'elysia'
import { ErrorSchema, FileSchema, FileListSchema } from '../../components/schemas'
import { FilesModel } from './model'

export const files = new Elysia()
  .model({ Error: ErrorSchema, File: FileSchema, FileList: FileListSchema })
  .get('/files', ({ query }) => { throw new Error('Not implemented') }, {
    query: FilesModel.list_filesQuery,
    response: { 200: 'FileList', default: 'Error' },
    detail: { tags: [], summary: 'List Files', operationId: 'list_files' },
  })
  .post('/files', ({ body }) => { throw new Error('Not implemented') }, {
    body: FilesModel.create_a_fileBody,
    response: { 200: 'File', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Create a File',
      description:
        "To upload a file to Increase, you'll need to send a request of Content-Type `multipart/form-data`. The request should contain the file you would like to upload, as well as the parameters for creating a file.",
      operationId: 'create_a_file',
    },
  })
  .get('/files/:file_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FilesModel.retrieve_a_fileParams,
    response: { 200: 'File', default: 'Error' },
    detail: { tags: [], summary: 'Retrieve a File', operationId: 'retrieve_a_file' },
  })
