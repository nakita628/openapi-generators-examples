import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BucketNameSchema,
  DeleteBucketRequestSchema,
  DeleteBucketResultSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  OperationSchema,
  OperationListSchema,
  OperationStatusSchema,
  OperationTypeSchema,
  RegionNameSchema,
  ResourceLocationSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  BooleanSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128DeletebucketModel } from './model'

export const xAmzTargetLightsail20161128Deletebucket = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BucketName: BucketNameSchema,
    DeleteBucketRequest: DeleteBucketRequestSchema,
    DeleteBucketResult: DeleteBucketResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    Operation: OperationSchema,
    OperationList: OperationListSchema,
    OperationStatus: OperationStatusSchema,
    OperationType: OperationTypeSchema,
    RegionName: RegionNameSchema,
    ResourceLocation: ResourceLocationSchema,
    ResourceName: ResourceNameSchema,
    ResourceType: ResourceTypeSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Boolean: BooleanSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.DeleteBucket', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128DeletebucketModel.DeleteBucketHeaders,
    body: 'DeleteBucketRequest',
    response: {
      200: 'DeleteBucketResult',
      480: 'AccessDeniedException',
      481: 'InvalidInputException',
      482: 'NotFoundException',
      483: 'ServiceException',
      484: 'UnauthenticatedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a Amazon Lightsail bucket.</p> <note> <p>When you delete your bucket, the bucket name is released and can be reused for a new bucket in your account or another Amazon Web Services account.</p> </note>',
      operationId: 'DeleteBucket',
    },
  })
