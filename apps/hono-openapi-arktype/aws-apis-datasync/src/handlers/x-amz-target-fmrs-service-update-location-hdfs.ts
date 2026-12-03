import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  UpdateLocationHdfsResponseSchema,
  UpdateLocationHdfsRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceUpdateLocationHdfsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.UpdateLocationHdfs',
  describeRoute({
    operationId: 'UpdateLocationHdfs',
    description:
      'Updates some parameters of a previously created location for a Hadoop Distributed File System cluster.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateLocationHdfsResponseSchema) } },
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
      'x-amz-target': "'FmrsService.UpdateLocationHdfs'",
    }),
  ),
  validator('json', UpdateLocationHdfsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
