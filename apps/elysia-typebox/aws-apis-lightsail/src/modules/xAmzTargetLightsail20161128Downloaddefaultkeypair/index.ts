import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  Base64Schema,
  DownloadDefaultKeyPairRequestSchema,
  DownloadDefaultKeyPairResultSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128DownloaddefaultkeypairModel } from './model'

export const xAmzTargetLightsail20161128Downloaddefaultkeypair = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSetupInProgressException: AccountSetupInProgressExceptionSchema,
    Base64: Base64Schema,
    DownloadDefaultKeyPairRequest: DownloadDefaultKeyPairRequestSchema,
    DownloadDefaultKeyPairResult: DownloadDefaultKeyPairResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.DownloadDefaultKeyPair', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128DownloaddefaultkeypairModel.DownloadDefaultKeyPairHeaders,
    body: 'DownloadDefaultKeyPairRequest',
    response: {
      200: 'DownloadDefaultKeyPairResult',
      480: 'ServiceException',
      481: 'InvalidInputException',
      482: 'NotFoundException',
      483: 'OperationFailureException',
      484: 'AccessDeniedException',
      485: 'AccountSetupInProgressException',
      486: 'UnauthenticatedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Downloads the regional Amazon Lightsail default key pair.</p> <p>This action also creates a Lightsail default key pair if a default key pair does not currently exist in the Amazon Web Services Region.</p>',
      operationId: 'DownloadDefaultKeyPair',
    },
  })
