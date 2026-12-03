import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalServerErrorSchema,
  DeleteStudioSessionMappingInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceDeleteStudioSessionMappingHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping',
  describeRoute({
    operationId: 'DeleteStudioSessionMapping',
    description: 'Removes a user or group from an Amazon EMR Studio.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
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
      'x-amz-target': z.literal('ElasticMapReduce.DeleteStudioSessionMapping'),
    }),
  ),
  validator('json', DeleteStudioSessionMappingInputSchema),
  (c) => { throw new Error('Not implemented') },
)
