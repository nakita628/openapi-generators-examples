import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  DescribeLocationObjectStorageResponseSchema,
  DescribeLocationObjectStorageRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceDescribeLocationObjectStorageHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeLocationObjectStorage',
  describeRoute({
    operationId: 'DescribeLocationObjectStorage',
    description: 'Returns metadata about your DataSync location for an object storage system.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeLocationObjectStorageResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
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
      'x-amz-target': "'FmrsService.DescribeLocationObjectStorage'",
    }),
  ),
  validator('json', DescribeLocationObjectStorageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
