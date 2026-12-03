import { Elysia, t } from 'elysia'
import {
  OktaDirectorySchema,
  OktaDirectoryListResponseSchema,
  OktaDirectoryResponseSchema,
  PaginationMetadataSchema,
} from '../../components/schemas'
import { OktaDirectoriesModel } from './model'

export const oktaDirectories = new Elysia()
  .model({
    OktaDirectory: OktaDirectorySchema,
    OktaDirectoryListResponse: OktaDirectoryListResponseSchema,
    OktaDirectoryResponse: OktaDirectoryResponseSchema,
    PaginationMetadata: PaginationMetadataSchema,
  })
  .get('/okta_directories/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OktaDirectoriesModel.PortalAPIOktaDirectoryControllerShowParams,
    response: {
      200: 'OktaDirectoryResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Okta Directories'],
      summary: 'Show Okta Directory',
      operationId: 'PortalAPI.OktaDirectoryController.show',
    },
  })
  .get('/okta_directories', ({ query }) => { throw new Error('Not implemented') }, {
    query: OktaDirectoriesModel.PortalAPIOktaDirectoryControllerIndexQuery,
    response: {
      200: 'OktaDirectoryListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Okta Directories'],
      summary: 'List Okta Directories',
      operationId: 'PortalAPI.OktaDirectoryController.index',
    },
  })
