import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  CreateStudioOutputSchema,
  CreateStudioInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceCreateStudioHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.CreateStudio',
  describeRoute({
    operationId: 'CreateStudio',
    description: 'Creates a new Amazon EMR Studio.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateStudioOutputSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'x-amz-target': "'ElasticMapReduce.CreateStudio'",
    }),
  ),
  validator('json', CreateStudioInputSchema),
  (c) => { throw new Error('Not implemented') },
)
