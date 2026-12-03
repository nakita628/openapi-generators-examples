import { Elysia, t } from 'elysia'
import {
  EntraDirectorySchema,
  EntraDirectoryListResponseSchema,
  EntraDirectoryResponseSchema,
  PaginationMetadataSchema,
} from '../../components/schemas'
import { EntraDirectoriesModel } from './model'

export const entraDirectories = new Elysia()
  .model({
    EntraDirectory: EntraDirectorySchema,
    EntraDirectoryListResponse: EntraDirectoryListResponseSchema,
    EntraDirectoryResponse: EntraDirectoryResponseSchema,
    PaginationMetadata: PaginationMetadataSchema,
  })
  .get('/entra_directories', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntraDirectoriesModel.PortalAPIEntraDirectoryControllerIndexQuery,
    response: {
      200: 'EntraDirectoryListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Entra Directories'],
      summary: 'List Entra Directories',
      operationId: 'PortalAPI.EntraDirectoryController.index',
    },
  })
  .get('/entra_directories/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EntraDirectoriesModel.PortalAPIEntraDirectoryControllerShowParams,
    response: {
      200: 'EntraDirectoryResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Entra Directories'],
      summary: 'Show Entra Directory',
      operationId: 'PortalAPI.EntraDirectoryController.show',
    },
  })
