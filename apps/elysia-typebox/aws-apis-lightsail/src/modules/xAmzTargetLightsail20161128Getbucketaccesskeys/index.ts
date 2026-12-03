import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccessKeySchema,
  AccessKeyLastUsedSchema,
  AccessKeyListSchema,
  BucketNameSchema,
  GetBucketAccessKeysRequestSchema,
  GetBucketAccessKeysResultSchema,
  IAMAccessKeyIdSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  ServiceExceptionSchema,
  StatusTypeSchema,
  UnauthenticatedExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetbucketaccesskeysModel } from './model'

export const xAmzTargetLightsail20161128Getbucketaccesskeys = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccessKey: AccessKeySchema,
    AccessKeyLastUsed: AccessKeyLastUsedSchema,
    AccessKeyList: AccessKeyListSchema,
    BucketName: BucketNameSchema,
    GetBucketAccessKeysRequest: GetBucketAccessKeysRequestSchema,
    GetBucketAccessKeysResult: GetBucketAccessKeysResultSchema,
    IAMAccessKeyId: IAMAccessKeyIdSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    StatusType: StatusTypeSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.GetBucketAccessKeys', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128GetbucketaccesskeysModel.GetBucketAccessKeysHeaders,
    body: 'GetBucketAccessKeysRequest',
    response: {
      200: 'GetBucketAccessKeysResult',
      480: 'AccessDeniedException',
      481: 'InvalidInputException',
      482: 'NotFoundException',
      483: 'ServiceException',
      484: 'UnauthenticatedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns the existing access key IDs for the specified Amazon Lightsail bucket.</p> <important> <p>This action does not return the secret access key value of an access key. You can get a secret access key only when you create it from the response of the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_CreateBucketAccessKey.html">CreateBucketAccessKey</a> action. If you lose the secret access key, you must create a new access key.</p> </important>',
      operationId: 'GetBucketAccessKeys',
    },
  })
