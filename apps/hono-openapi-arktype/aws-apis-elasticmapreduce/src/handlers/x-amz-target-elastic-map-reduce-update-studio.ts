import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  UpdateStudioInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceUpdateStudioHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.UpdateStudio',
  describeRoute({
    operationId: 'UpdateStudio',
    description:
      'Updates an Amazon EMR Studio configuration, including attributes such as name, description, and subnets.',
    responses: {
      '200': { description: 'Success' },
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
      'x-amz-target': "'ElasticMapReduce.UpdateStudio'",
    }),
  ),
  validator('json', UpdateStudioInputSchema),
  (c) => { throw new Error('Not implemented') },
)
