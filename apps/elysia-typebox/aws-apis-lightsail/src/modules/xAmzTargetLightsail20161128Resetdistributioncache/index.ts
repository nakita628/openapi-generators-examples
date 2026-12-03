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
  ResetDistributionCacheRequestSchema,
  ResetDistributionCacheResultSchema,
  ResourceLocationSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  BooleanSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128ResetdistributioncacheModel } from './model'

export const xAmzTargetLightsail20161128Resetdistributioncache = new Elysia()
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
    ResetDistributionCacheRequest: ResetDistributionCacheRequestSchema,
    ResetDistributionCacheResult: ResetDistributionCacheResultSchema,
    ResourceLocation: ResourceLocationSchema,
    ResourceName: ResourceNameSchema,
    ResourceType: ResourceTypeSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Boolean: BooleanSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.ResetDistributionCache', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128ResetdistributioncacheModel.ResetDistributionCacheHeaders,
    body: 'ResetDistributionCacheRequest',
    response: {
      200: 'ResetDistributionCacheResult',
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
        '<p>Deletes currently cached content from your Amazon Lightsail content delivery network (CDN) distribution.</p> <p>After resetting the cache, the next time a content request is made, your distribution pulls, serves, and caches it from the origin.</p>',
      operationId: 'ResetDistributionCache',
    },
  })
