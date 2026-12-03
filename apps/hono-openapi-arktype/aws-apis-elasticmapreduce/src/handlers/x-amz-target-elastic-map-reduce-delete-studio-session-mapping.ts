import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.DeleteStudioSessionMapping'",
    }),
  ),
  validator('json', DeleteStudioSessionMappingInputSchema),
  (c) => { throw new Error('Not implemented') },
)
