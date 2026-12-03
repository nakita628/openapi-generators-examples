import { Elysia, t } from 'elysia'
import {
  GoogleDirectorySchema,
  GoogleDirectoryListResponseSchema,
  GoogleDirectoryResponseSchema,
  PaginationMetadataSchema,
} from '../../components/schemas'
import { GoogleDirectoriesModel } from './model'

export const googleDirectories = new Elysia()
  .model({
    GoogleDirectory: GoogleDirectorySchema,
    GoogleDirectoryListResponse: GoogleDirectoryListResponseSchema,
    GoogleDirectoryResponse: GoogleDirectoryResponseSchema,
    PaginationMetadata: PaginationMetadataSchema,
  })
  .get('/google_directories', ({ query }) => { throw new Error('Not implemented') }, {
    query: GoogleDirectoriesModel.PortalAPIGoogleDirectoryControllerIndexQuery,
    response: {
      200: 'GoogleDirectoryListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Google Directories'],
      summary: 'List Google Directories',
      operationId: 'PortalAPI.GoogleDirectoryController.index',
    },
  })
  .get('/google_directories/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GoogleDirectoriesModel.PortalAPIGoogleDirectoryControllerShowParams,
    response: {
      200: 'GoogleDirectoryResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Google Directories'],
      summary: 'Show Google Directory',
      operationId: 'PortalAPI.GoogleDirectoryController.show',
    },
  })
