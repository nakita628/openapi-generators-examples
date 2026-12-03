import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ServiceExceptionSchema,
  InvalidInputExceptionSchema,
  AccessDeniedExceptionSchema,
  UnauthenticatedExceptionSchema,
  GetBucketBundlesResultSchema,
  GetBucketBundlesRequestSchema,
} from '../components'

export const xAmzTargetLightsail20161128GetBucketBundlesHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetBucketBundles',
  describeRoute({
    operationId: 'GetBucketBundles',
    description:
      '<p>Returns the bundles that you can apply to a Amazon Lightsail bucket.</p> <p>The bucket bundle specifies the monthly cost, storage quota, and data transfer quota for a bucket.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_UpdateBucketBundle.html">UpdateBucketBundle</a> action to update the bundle for a bucket.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetBucketBundlesResultSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '483': {
        description: 'UnauthenticatedException',
        content: { 'application/json': { schema: resolver(UnauthenticatedExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetBucketBundles'",
    }),
  ),
  validator('json', GetBucketBundlesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
