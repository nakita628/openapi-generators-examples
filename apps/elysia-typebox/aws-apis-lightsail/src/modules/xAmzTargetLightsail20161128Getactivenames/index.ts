import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  GetActiveNamesRequestSchema,
  GetActiveNamesResultSchema,
  InvalidInputExceptionSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  ServiceExceptionSchema,
  StringListSchema,
  UnauthenticatedExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetactivenamesModel } from './model'

export const xAmzTargetLightsail20161128Getactivenames = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSetupInProgressException: AccountSetupInProgressExceptionSchema,
    GetActiveNamesRequest: GetActiveNamesRequestSchema,
    GetActiveNamesResult: GetActiveNamesResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    StringList: StringListSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.GetActiveNames', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128GetactivenamesModel.GetActiveNamesHeaders,
    body: 'GetActiveNamesRequest',
    response: {
      200: 'GetActiveNamesResult',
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
      description: 'Returns the names of all active (not deleted) resources.',
      operationId: 'GetActiveNames',
    },
  })
