import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('FmrsService.DescribeLocationS3'),
    }),
  ),
  validator('json', DescribeLocationS3RequestSchema),
  (c) => { throw new Error('Not implemented') },
)
