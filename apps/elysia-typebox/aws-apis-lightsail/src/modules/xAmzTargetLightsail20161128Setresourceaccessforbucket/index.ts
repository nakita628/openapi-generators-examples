import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BucketNameSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  OperationSchema,
  OperationListSchema,
  OperationStatusSchema,
  OperationTypeSchema,
  RegionNameSchema,
  ResourceBucketAccessSchema,
  ResourceLocationSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
  ServiceExceptionSchema,
  SetResourceAccessForBucketRequestSchema,
  SetResourceAccessForBucketResultSchema,
  UnauthenticatedExceptionSchema,
  BooleanSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128SetresourceaccessforbucketModel } from './model'

export const xAmzTargetLightsail20161128Setresourceaccessforbucket = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BucketName: BucketNameSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    Operation: OperationSchema,
    OperationList: OperationListSchema,
    OperationStatus: OperationStatusSchema,
    OperationType: OperationTypeSchema,
    RegionName: RegionNameSchema,
    ResourceBucketAccess: ResourceBucketAccessSchema,
    ResourceLocation: ResourceLocationSchema,
    ResourceName: ResourceNameSchema,
    ResourceType: ResourceTypeSchema,
    ServiceException: ServiceExceptionSchema,
    SetResourceAccessForBucketRequest: SetResourceAccessForBucketRequestSchema,
    SetResourceAccessForBucketResult: SetResourceAccessForBucketResultSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Boolean: BooleanSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.SetResourceAccessForBucket', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetLightsail20161128SetresourceaccessforbucketModel.SetResourceAccessForBucketHeaders,
    body: 'SetResourceAccessForBucketRequest',
    response: {
      200: 'SetResourceAccessForBucketResult',
      480: 'AccessDeniedException',
      481: 'InvalidInputException',
      482: 'NotFoundException',
      483: 'ServiceException',
      484: 'UnauthenticatedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Sets the Amazon Lightsail resources that can access the specified Lightsail bucket.</p> <p>Lightsail buckets currently support setting access for Lightsail instances in the same Amazon Web Services Region.</p>',
      operationId: 'SetResourceAccessForBucket',
    },
  })
