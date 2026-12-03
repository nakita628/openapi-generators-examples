import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  InvalidInputExceptionSchema,
  IsVpcPeeredRequestSchema,
  IsVpcPeeredResultSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  BooleanSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128IsvpcpeeredModel } from './model'

export const xAmzTargetLightsail20161128Isvpcpeered = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSetupInProgressException: AccountSetupInProgressExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsVpcPeeredRequest: IsVpcPeeredRequestSchema,
    IsVpcPeeredResult: IsVpcPeeredResultSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Boolean: BooleanSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.IsVpcPeered', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128IsvpcpeeredModel.IsVpcPeeredHeaders,
    body: 'IsVpcPeeredRequest',
    response: {
      200: 'IsVpcPeeredResult',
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
      description: 'Returns a Boolean value indicating whether your Lightsail VPC is peered.',
      operationId: 'IsVpcPeered',
    },
  })
