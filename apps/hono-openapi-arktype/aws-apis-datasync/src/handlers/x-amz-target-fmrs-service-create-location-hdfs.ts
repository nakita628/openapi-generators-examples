import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  CreateLocationHdfsResponseSchema,
  CreateLocationHdfsRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceCreateLocationHdfsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateLocationHdfs',
  describeRoute({
    operationId: 'CreateLocationHdfs',
    description: 'Creates an endpoint for a Hadoop Distributed File System (HDFS). ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateLocationHdfsResponseSchema) } },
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
      'x-amz-target': "'FmrsService.CreateLocationHdfs'",
    }),
  ),
  validator('json', CreateLocationHdfsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
