import { Elysia, t } from 'elysia'
import { ApiResponseSchema, DirEntrySchema } from '../../components/schemas'
import { SharesModel } from './model'

export const shares = new Elysia()
  .model({ ApiResponse: ApiResponseSchema, DirEntry: DirEntrySchema })
  .get('/shares/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SharesModel.get_shareParams,
    query: SharesModel.get_shareQuery,
    response: {
      200: t.Void(),
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['public shares'],
      summary: 'Download shared files and folders as a single zip file',
      description:
        'A zip file, containing the shared files and folders, will be generated on the fly and returned as response body. Only folders and regular files will be included in the zip. The share must be defined with the read scope and the associated user must have list and download permissions',
      operationId: 'get_share',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/shares/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SharesModel.upload_to_shareParams,
    body: SharesModel.upload_to_shareBody,
    response: {
      201: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      413: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['public shares'],
      summary: 'Upload one or more files to the shared path',
      description:
        'The share must be defined with the write scope and the associated user must have the upload permission',
      operationId: 'upload_to_share',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/shares/:id/files', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SharesModel.download_share_fileParams,
    query: SharesModel.download_share_fileQuery,
    response: {
      200: t.Void(),
      206: t.Void(),
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['public shares'],
      summary: 'Download a single file',
      description:
        'Returns the file contents as response body. The share must have exactly one path defined and it must be a directory for this to work',
      operationId: 'download_share_file',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/shares/:id/dirs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SharesModel.get_share_dir_contentsParams,
    query: SharesModel.get_share_dir_contentsQuery,
    response: {
      200: SharesModel.get_share_dir_contentsResponse200,
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['public shares'],
      summary: 'Read directory contents',
      description:
        'Returns the contents of the specified directory for the specified share. The share must have exactly one path defined and it must be a directory for this to work',
      operationId: 'get_share_dir_contents',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/shares/:id/:fileName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SharesModel.upload_single_to_shareParams,
    headers: SharesModel.upload_single_to_shareHeaders,
    response: {
      201: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      413: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['public shares'],
      summary: 'Upload a single file to the shared path',
      description:
        'The share must be defined with the write scope and the associated user must have the upload/overwrite permissions',
      operationId: 'upload_single_to_share',
      security: [{ BasicAuth: [] }],
    },
  })
