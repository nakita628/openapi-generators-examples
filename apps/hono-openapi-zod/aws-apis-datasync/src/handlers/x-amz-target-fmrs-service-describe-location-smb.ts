import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('FmrsService.DescribeLocationSmb'),
    }),
  ),
  validator('json', DescribeLocationSmbRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
