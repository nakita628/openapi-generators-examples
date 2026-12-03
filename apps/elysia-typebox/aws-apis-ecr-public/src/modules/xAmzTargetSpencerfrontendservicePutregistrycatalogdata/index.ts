import { Elysia } from 'elysia'
import {
  InvalidParameterExceptionSchema,
  PutRegistryCatalogDataRequestSchema,
  PutRegistryCatalogDataResponseSchema,
  RegistryCatalogDataSchema,
  RegistryDisplayNameSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSpencerfrontendservicePutregistrycatalogdataModel } from './model'

export const xAmzTargetSpencerfrontendservicePutregistrycatalogdata = new Elysia()
  .model({
    InvalidParameterException: InvalidParameterExceptionSchema,
    PutRegistryCatalogDataRequest: PutRegistryCatalogDataRequestSchema,
    PutRegistryCatalogDataResponse: PutRegistryCatalogDataResponseSchema,
    RegistryCatalogData: RegistryCatalogDataSchema,
    RegistryDisplayName: RegistryDisplayNameSchema,
    ServerException: ServerExceptionSchema,
    UnsupportedCommandException: UnsupportedCommandExceptionSchema,
  })
  .post('/#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetSpencerfrontendservicePutregistrycatalogdataModel.PutRegistryCatalogDataHeaders,
    body: 'PutRegistryCatalogDataRequest',
    response: {
      200: 'PutRegistryCatalogDataResponse',
      480: 'ServerException',
      481: 'InvalidParameterException',
      482: 'UnsupportedCommandException',
    },
    detail: {
      tags: [],
      description: 'Create or update the catalog data for a public registry.',
      operationId: 'PutRegistryCatalogData',
    },
  })
