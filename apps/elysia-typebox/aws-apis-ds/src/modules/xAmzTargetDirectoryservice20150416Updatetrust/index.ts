import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  RequestIdSchema,
  SelectiveAuthSchema,
  ServiceExceptionSchema,
  TrustIdSchema,
  UpdateTrustRequestSchema,
  UpdateTrustResultSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416UpdatetrustModel } from './model'

export const xAmzTargetDirectoryservice20150416Updatetrust = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    RequestId: RequestIdSchema,
    SelectiveAuth: SelectiveAuthSchema,
    ServiceException: ServiceExceptionSchema,
    TrustId: TrustIdSchema,
    UpdateTrustRequest: UpdateTrustRequestSchema,
    UpdateTrustResult: UpdateTrustResultSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.UpdateTrust', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416UpdatetrustModel.UpdateTrustHeaders,
    body: 'UpdateTrustRequest',
    response: {
      200: 'UpdateTrustResult',
      480: 'EntityDoesNotExistException',
      481: 'InvalidParameterException',
      482: 'ClientException',
      483: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        'Updates the trust that has been set up between your Managed Microsoft AD directory and an self-managed Active Directory.',
      operationId: 'UpdateTrust',
    },
  })
