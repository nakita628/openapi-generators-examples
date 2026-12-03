import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DeleteAssociatedConditionalForwarderSchema,
  DeleteTrustRequestSchema,
  DeleteTrustResultSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  ServiceExceptionSchema,
  TrustIdSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416DeletetrustModel } from './model'

export const xAmzTargetDirectoryservice20150416Deletetrust = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    DeleteAssociatedConditionalForwarder: DeleteAssociatedConditionalForwarderSchema,
    DeleteTrustRequest: DeleteTrustRequestSchema,
    DeleteTrustResult: DeleteTrustResultSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    TrustId: TrustIdSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.DeleteTrust', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416DeletetrustModel.DeleteTrustHeaders,
    body: 'DeleteTrustRequest',
    response: {
      200: 'DeleteTrustResult',
      480: 'EntityDoesNotExistException',
      481: 'InvalidParameterException',
      482: 'ClientException',
      483: 'ServiceException',
      484: 'UnsupportedOperationException',
    },
    detail: {
      tags: [],
      description:
        'Deletes an existing trust relationship between your Managed Microsoft AD directory and an external domain.',
      operationId: 'DeleteTrust',
    },
  })
