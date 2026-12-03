import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DistributionBundleSchema,
  DistributionBundleListSchema,
  GetDistributionBundlesRequestSchema,
  GetDistributionBundlesResultSchema,
  InvalidInputExceptionSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  BooleanSchema,
  FloatSchema,
  IntegerSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetdistributionbundlesModel } from './model'

export const xAmzTargetLightsail20161128Getdistributionbundles = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DistributionBundle: DistributionBundleSchema,
    DistributionBundleList: DistributionBundleListSchema,
    GetDistributionBundlesRequest: GetDistributionBundlesRequestSchema,
    GetDistributionBundlesResult: GetDistributionBundlesResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Boolean: BooleanSchema,
    Float: FloatSchema,
    Integer: IntegerSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.GetDistributionBundles', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128GetdistributionbundlesModel.GetDistributionBundlesHeaders,
    body: 'GetDistributionBundlesRequest',
    response: {
      200: 'GetDistributionBundlesResult',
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
        '<p>Returns the bundles that can be applied to your Amazon Lightsail content delivery network (CDN) distributions.</p> <p>A distribution bundle specifies the monthly network transfer quota and monthly cost of your distribution.</p>',
      operationId: 'GetDistributionBundles',
    },
  })
