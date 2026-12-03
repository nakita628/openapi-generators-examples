import { Elysia } from 'elysia'
import {
  GetRegistryCatalogDataRequestSchema,
  GetRegistryCatalogDataResponseSchema,
  RegistryCatalogDataSchema,
  RegistryDisplayNameSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSpencerfrontendserviceGetregistrycatalogdataModel } from './model'

export const xAmzTargetSpencerfrontendserviceGetregistrycatalogdata = new Elysia()
  .model({
    GetRegistryCatalogDataRequest: GetRegistryCatalogDataRequestSchema,
    GetRegistryCatalogDataResponse: GetRegistryCatalogDataResponseSchema,
    RegistryCatalogData: RegistryCatalogDataSchema,
    RegistryDisplayName: RegistryDisplayNameSchema,
    ServerException: ServerExceptionSchema,
    UnsupportedCommandException: UnsupportedCommandExceptionSchema,
  })
  .post('/#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetSpencerfrontendserviceGetregistrycatalogdataModel.GetRegistryCatalogDataHeaders,
    body: 'GetRegistryCatalogDataRequest',
    response: {
      200: 'GetRegistryCatalogDataResponse',
      480: 'ServerException',
      481: 'UnsupportedCommandException',
    },
    detail: {
      tags: [],
      description: 'Retrieves catalog metadata for a public registry.',
      operationId: 'GetRegistryCatalogData',
    },
  })
