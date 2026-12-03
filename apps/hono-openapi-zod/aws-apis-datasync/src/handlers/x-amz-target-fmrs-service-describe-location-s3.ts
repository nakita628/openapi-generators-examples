import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  DescribeLocationS3ResponseSchema,
  DescribeLocationS3RequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceDescribeLocationS3Handler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeLocationS3',
  describeRoute({
    operationId: 'DescribeLocationS3',
    description: 'Returns metadata, such as bucket name, about an Amazon S3 bucket location.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeLocationS3ResponseSchema) } },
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
      'x-amz-target': z.literal('FmrsService.DescribeLocationS3'),
    }),
  ),
  validator('json', DescribeLocationS3RequestSchema),
  (c) => { throw new Error('Not implemented') },
)
