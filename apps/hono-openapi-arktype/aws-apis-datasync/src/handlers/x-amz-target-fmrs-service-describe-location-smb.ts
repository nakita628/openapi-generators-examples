import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  DescribeLocationSmbResponseSchema,
  DescribeLocationSmbRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceDescribeLocationSmbHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeLocationSmb',
  describeRoute({
    operationId: 'DescribeLocationSmb',
    description: 'Returns metadata, such as the path and user information about an SMB location.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeLocationSmbResponseSchema) } },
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
      'x-amz-target': "'FmrsService.DescribeLocationSmb'",
    }),
  ),
  validator('json', DescribeLocationSmbRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
