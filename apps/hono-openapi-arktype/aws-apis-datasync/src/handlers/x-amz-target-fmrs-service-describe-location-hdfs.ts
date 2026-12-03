import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.DescribeLocationHdfs'",
    }),
  ),
  validator('json', DescribeLocationHdfsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
