import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  FileRequestSchema,
  FileRequestCopyRequestSchema,
  FileRequestUpdateRequestSchema,
  FolderBaseSchema,
  FolderMiniSchema,
  UserBaseSchema,
  UserMiniSchema,
} from '../../components/schemas'
import { FileRequestsModel } from './model'

export const fileRequests = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    FileRequest: FileRequestSchema,
    FileRequestCopyRequest: FileRequestCopyRequestSchema,
    FileRequestUpdateRequest: FileRequestUpdateRequestSchema,
    FolderBase: FolderBaseSchema,
    FolderMini: FolderMiniSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
  })
  .get('/file_requests/:file_request_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FileRequestsModel.get_file_requests_idParams,
    response: {
      200: 'FileRequest',
      401: 'ClientError',
      404: 'ClientError',
      405: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['File requests'],
      summary: 'Get file request',
      description: 'Retrieves the information about a file request.',
      operationId: 'get_file_requests_id',
    },
  })
  .put('/file_requests/:file_request_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: FileRequestsModel.put_file_requests_idParams,
    headers: FileRequestsModel.put_file_requests_idHeaders,
    body: 'FileRequestUpdateRequest',
    response: {
      200: 'FileRequest',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      405: 'ClientError',
      412: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['File requests'],
      summary: 'Update file request',
      description:
        'Updates a file request. This can be used to activate or\ndeactivate a file request.',
      operationId: 'put_file_requests_id',
    },
  })
  .delete('/file_requests/:file_request_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FileRequestsModel.delete_file_requests_idParams,
    response: {
      204: t.Void(),
      401: 'ClientError',
      404: 'ClientError',
      405: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['File requests'],
      summary: 'Delete file request',
      description: 'Deletes a file request permanently.',
      operationId: 'delete_file_requests_id',
    },
  })
  .post('/file_requests/:file_request_id/copy', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FileRequestsModel.post_file_requests_id_copyParams,
    body: 'FileRequestCopyRequest',
    response: {
      200: 'FileRequest',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      405: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['File requests'],
      summary: 'Copy file request',
      description:
        'Copies an existing file request that is already present on one folder,\nand applies it to another folder.',
      operationId: 'post_file_requests_id_copy',
    },
  })
