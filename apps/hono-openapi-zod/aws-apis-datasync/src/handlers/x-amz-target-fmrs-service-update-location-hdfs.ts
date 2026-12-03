import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('FmrsService.UpdateLocationHdfs'),
    }),
  ),
  validator('json', UpdateLocationHdfsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
