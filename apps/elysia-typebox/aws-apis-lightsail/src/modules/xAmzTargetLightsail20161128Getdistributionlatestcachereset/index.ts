import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetDistributionLatestCacheResetRequestSchema,
  GetDistributionLatestCacheResetResultSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  ResourceNameSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetdistributionlatestcacheresetModel } from './model'

export const xAmzTargetLightsail20161128Getdistributionlatestcachereset = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetDistributionLatestCacheResetRequest: GetDistributionLatestCacheResetRequestSchema,
    GetDistributionLatestCacheResetResult: GetDistributionLatestCacheResetResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    ResourceName: ResourceNameSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=Lightsail_20161128.GetDistributionLatestCacheReset',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetLightsail20161128GetdistributionlatestcacheresetModel.GetDistributionLatestCacheResetHeaders,
      body: 'GetDistributionLatestCacheResetRequest',
      response: {
        200: 'GetDistributionLatestCacheResetResult',
        480: 'ServiceException',
        481: 'InvalidInputException',
        482: 'NotFoundException',
        483: 'OperationFailureException',
        484: 'AccessDeniedException',
        485: 'UnauthenticatedException',
      },
      detail: {
        tags: [],
        description:
          'Returns the timestamp and status of the last cache reset of a specific Amazon Lightsail content delivery network (CDN) distribution.',
        operationId: 'GetDistributionLatestCacheReset',
      },
    },
  )
