import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  DescribeLocationHdfsResponseSchema,
  DescribeLocationHdfsRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceDescribeLocationHdfsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeLocationHdfs',
  describeRoute({
    operationId: 'DescribeLocationHdfs',
    description:
      'Returns metadata, such as the authentication information about the Hadoop Distributed File System (HDFS) location. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeLocationHdfsResponseSchema) } },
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
      'x-amz-target': v.literal('FmrsService.DescribeLocationHdfs'),
    }),
  ),
  validator('json', DescribeLocationHdfsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
