import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  OperationSchema,
  OperationFailureExceptionSchema,
  OperationStatusSchema,
  OperationTypeSchema,
  RegionNameSchema,
  ResourceLocationSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  UpdateDistributionBundleRequestSchema,
  UpdateDistributionBundleResultSchema,
  BooleanSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128UpdatedistributionbundleModel } from './model'

export const xAmzTargetLightsail20161128Updatedistributionbundle = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    Operation: OperationSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    OperationStatus: OperationStatusSchema,
    OperationType: OperationTypeSchema,
    RegionName: RegionNameSchema,
    ResourceLocation: ResourceLocationSchema,
    ResourceName: ResourceNameSchema,
    ResourceType: ResourceTypeSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    UpdateDistributionBundleRequest: UpdateDistributionBundleRequestSchema,
    UpdateDistributionBundleResult: UpdateDistributionBundleResultSchema,
    Boolean: BooleanSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.UpdateDistributionBundle', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetLightsail20161128UpdatedistributionbundleModel.UpdateDistributionBundleHeaders,
    body: 'UpdateDistributionBundleRequest',
    response: {
      200: 'UpdateDistributionBundleResult',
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
        "<p>Updates the bundle of your Amazon Lightsail content delivery network (CDN) distribution.</p> <p>A distribution bundle specifies the monthly network transfer quota and monthly cost of your distribution.</p> <p>Update your distribution's bundle if your distribution is going over its monthly network transfer quota and is incurring an overage fee.</p> <p>You can update your distribution's bundle only one time within your monthly Amazon Web Services billing cycle. To determine if you can update your distribution's bundle, use the <code>GetDistributions</code> action. The <code>ableToUpdateBundle</code> parameter in the result will indicate whether you can currently update your distribution's bundle.</p>",
      operationId: 'UpdateDistributionBundle',
    },
  })
