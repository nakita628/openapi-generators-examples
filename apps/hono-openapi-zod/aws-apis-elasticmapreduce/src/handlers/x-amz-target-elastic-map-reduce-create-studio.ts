import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ElasticMapReduce.CreateStudio'),
    }),
  ),
  validator('json', CreateStudioInputSchema),
  (c) => { throw new Error('Not implemented') },
)
