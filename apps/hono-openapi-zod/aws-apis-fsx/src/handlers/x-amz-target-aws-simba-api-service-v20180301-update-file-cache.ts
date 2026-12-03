import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  UnsupportedOperationSchema,
  ServiceLimitExceededSchema,
  IncompatibleParameterErrorSchema,
  MissingFileCacheConfigurationSchema,
  FileCacheNotFoundSchema,
  UpdateFileCacheResponseSchema,
  UpdateFileCacheRequestSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301UpdateFileCacheHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.UpdateFileCache',
  describeRoute({
    operationId: 'UpdateFileCache',
    description:
      'Updates the configuration of an existing Amazon File Cache resource. You can update multiple properties in a single request.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateFileCacheResponseSchema) } },
      },
      '480': {
        description: 'BadRequest',
        content: { 'application/json': { schema: resolver(BadRequestSchema) } },
      },
      '481': {
        description: 'UnsupportedOperation',
        content: { 'application/json': { schema: resolver(UnsupportedOperationSchema) } },
      },
      '482': {
        description: 'IncompatibleParameterError',
        content: { 'application/json': { schema: resolver(IncompatibleParameterErrorSchema) } },
      },
      '483': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '484': {
        description: 'FileCacheNotFound',
        content: { 'application/json': { schema: resolver(FileCacheNotFoundSchema) } },
      },
      '485': {
        description: 'MissingFileCacheConfiguration',
        content: { 'application/json': { schema: resolver(MissingFileCacheConfigurationSchema) } },
      },
      '486': {
        description: 'ServiceLimitExceeded',
        content: { 'application/json': { schema: resolver(ServiceLimitExceededSchema) } },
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
      'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.UpdateFileCache'),
    }),
  ),
  validator('json', UpdateFileCacheRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
