import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalServerErrorSchema,
  ListStudioSessionMappingsOutputSchema,
  ListStudioSessionMappingsInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceListStudioSessionMappingsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings',
  describeRoute({
    operationId: 'ListStudioSessionMappings',
    description:
      'Returns a list of all user or group session mappings for the Amazon EMR Studio specified by <code>StudioId</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListStudioSessionMappingsOutputSchema) },
        },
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
  validator('query', type({ 'Marker?': 'string' })),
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
      'x-amz-target': "'ElasticMapReduce.ListStudioSessionMappings'",
    }),
  ),
  validator('json', ListStudioSessionMappingsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
