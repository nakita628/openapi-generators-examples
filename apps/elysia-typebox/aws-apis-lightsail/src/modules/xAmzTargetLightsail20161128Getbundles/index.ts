import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  AppCategorySchema,
  AppCategoryListSchema,
  BundleSchema,
  BundleListSchema,
  GetBundlesRequestSchema,
  GetBundlesResultSchema,
  InstancePlatformSchema,
  InstancePlatformListSchema,
  InvalidInputExceptionSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  BooleanSchema,
  FloatSchema,
  IntegerSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetbundlesModel } from './model'

export const xAmzTargetLightsail20161128Getbundles = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSetupInProgressException: AccountSetupInProgressExceptionSchema,
    AppCategory: AppCategorySchema,
    AppCategoryList: AppCategoryListSchema,
    Bundle: BundleSchema,
    BundleList: BundleListSchema,
    GetBundlesRequest: GetBundlesRequestSchema,
    GetBundlesResult: GetBundlesResultSchema,
    InstancePlatform: InstancePlatformSchema,
    InstancePlatformList: InstancePlatformListSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Boolean: BooleanSchema,
    Float: FloatSchema,
    Integer: IntegerSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.GetBundles', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128GetbundlesModel.GetBundlesHeaders,
    body: 'GetBundlesRequest',
    response: {
      200: 'GetBundlesResult',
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
        '<p>Returns the bundles that you can apply to an Amazon Lightsail instance when you create it.</p> <p>A bundle describes the specifications of an instance, such as the monthly cost, amount of memory, the number of vCPUs, amount of storage space, and monthly network data transfer quota.</p> <note> <p>Bundles are referred to as <i>instance plans</i> in the Lightsail console.</p> </note>',
      operationId: 'GetBundles',
    },
  })
