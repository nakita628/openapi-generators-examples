import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  ServiceExceptionSchema,
  TrustIdSchema,
  UnsupportedOperationExceptionSchema,
  VerifyTrustRequestSchema,
  VerifyTrustResultSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416VerifytrustModel } from './model'

export const xAmzTargetDirectoryservice20150416Verifytrust = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    TrustId: TrustIdSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    VerifyTrustRequest: VerifyTrustRequestSchema,
    VerifyTrustResult: VerifyTrustResultSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.VerifyTrust', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416VerifytrustModel.VerifyTrustHeaders,
    body: 'VerifyTrustRequest',
    response: {
      200: 'VerifyTrustResult',
      480: 'EntityDoesNotExistException',
      481: 'InvalidParameterException',
      482: 'ClientException',
      483: 'ServiceException',
      484: 'UnsupportedOperationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Directory Service for Microsoft Active Directory allows you to configure and verify trust relationships.</p> <p>This action verifies a trust relationship between your Managed Microsoft AD directory and an external domain.</p>',
      operationId: 'VerifyTrust',
    },
  })
