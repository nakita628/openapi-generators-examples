import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalServerErrorSchema,
  GetStudioSessionMappingOutputSchema,
  GetStudioSessionMappingInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceGetStudioSessionMappingHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping',
  describeRoute({
    operationId: 'GetStudioSessionMapping',
    description:
      'Fetches mapping details for the specified Amazon EMR Studio and identity (user or group).',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetStudioSessionMappingOutputSchema) } },
      },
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
      'x-amz-target': "'ElasticMapReduce.GetStudioSessionMapping'",
    }),
  ),
  validator('json', GetStudioSessionMappingInputSchema),
  (c) => { throw new Error('Not implemented') },
)
