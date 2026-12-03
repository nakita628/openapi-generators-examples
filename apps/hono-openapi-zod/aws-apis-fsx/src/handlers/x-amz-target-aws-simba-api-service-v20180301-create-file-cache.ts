import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  ServiceLimitExceededSchema,
  IncompatibleParameterErrorSchema,
  CreateFileCacheResponseSchema,
  CreateFileCacheRequestSchema,
  InvalidNetworkSettingsSchema,
  InvalidPerUnitStorageThroughputSchema,
  MissingFileCacheConfigurationSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301CreateFileCacheHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CreateFileCache',
  describeRoute({
    operationId: 'CreateFileCache',
    description:
      "<p>Creates a new Amazon File Cache resource.</p> <p>You can use this operation with a client request token in the request that Amazon File Cache uses to ensure idempotent creation. If a cache with the specified client request token exists and the parameters match, <code>CreateFileCache</code> returns the description of the existing cache. If a cache with the specified client request token exists and the parameters don't match, this call returns <code>IncompatibleParameterError</code>. If a file cache with the specified client request token doesn't exist, <code>CreateFileCache</code> does the following: </p> <ul> <li> <p>Creates a new, empty Amazon File Cache resourcewith an assigned ID, and an initial lifecycle state of <code>CREATING</code>.</p> </li> <li> <p>Returns the description of the cache in JSON format.</p> </li> </ul> <note> <p>The <code>CreateFileCache</code> call returns while the cache's lifecycle state is still <code>CREATING</code>. You can check the cache creation status by calling the <a href=\"https://docs.aws.amazon.com/fsx/latest/APIReference/API_DescribeFileCaches.html\">DescribeFileCaches</a> operation, which returns the cache state along with other information.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateFileCacheResponseSchema) } },
      },
      '480': {
        description: 'BadRequest',
        content: { 'application/json': { schema: resolver(BadRequestSchema) } },
      },
      '481': {
        description: 'IncompatibleParameterError',
        content: { 'application/json': { schema: resolver(IncompatibleParameterErrorSchema) } },
      },
      '482': {
        description: 'InvalidNetworkSettings',
        content: { 'application/json': { schema: resolver(InvalidNetworkSettingsSchema) } },
      },
      '483': {
        description: 'InvalidPerUnitStorageThroughput',
        content: {
          'application/json': { schema: resolver(InvalidPerUnitStorageThroughputSchema) },
        },
      },
      '484': {
        description: 'ServiceLimitExceeded',
        content: { 'application/json': { schema: resolver(ServiceLimitExceededSchema) } },
      },
      '485': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '486': {
        description: 'MissingFileCacheConfiguration',
        content: { 'application/json': { schema: resolver(MissingFileCacheConfigurationSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.CreateFileCache'),
    }),
  ),
  validator('json', CreateFileCacheRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
