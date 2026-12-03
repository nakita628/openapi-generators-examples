import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BucketBundleSchema,
  BucketBundleListSchema,
  GetBucketBundlesRequestSchema,
  GetBucketBundlesResultSchema,
  InvalidInputExceptionSchema,
  NonEmptyStringSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  BooleanSchema,
  FloatSchema,
  IntegerSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetbucketbundlesModel } from './model'

export const xAmzTargetLightsail20161128Getbucketbundles = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BucketBundle: BucketBundleSchema,
    BucketBundleList: BucketBundleListSchema,
    GetBucketBundlesRequest: GetBucketBundlesRequestSchema,
    GetBucketBundlesResult: GetBucketBundlesResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Boolean: BooleanSchema,
    Float: FloatSchema,
    Integer: IntegerSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.GetBucketBundles', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128GetbucketbundlesModel.GetBucketBundlesHeaders,
    body: 'GetBucketBundlesRequest',
    response: {
      200: 'GetBucketBundlesResult',
      480: 'AccessDeniedException',
      481: 'InvalidInputException',
      482: 'ServiceException',
      483: 'UnauthenticatedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns the bundles that you can apply to a Amazon Lightsail bucket.</p> <p>The bucket bundle specifies the monthly cost, storage quota, and data transfer quota for a bucket.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_UpdateBucketBundle.html">UpdateBucketBundle</a> action to update the bundle for a bucket.</p>',
      operationId: 'GetBucketBundles',
    },
  })
