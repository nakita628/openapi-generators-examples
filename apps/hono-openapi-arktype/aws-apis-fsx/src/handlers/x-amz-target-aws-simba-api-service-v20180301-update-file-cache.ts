import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.UpdateFileCache'",
    }),
  ),
  validator('json', UpdateFileCacheRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
