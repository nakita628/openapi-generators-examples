import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceLimitExceededSchema,
  CreateProjectOutputSchema,
  CreateProjectInputSchema,
} from '../components'

export const xAmzTargetSageMakerCreateProjectHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateProject',
  describeRoute({
    operationId: 'CreateProject',
    description:
      'Creates a machine learning (ML) project that can contain one or more templates that set up an ML pipeline from training to deploying an approved model.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateProjectOutputSchema) } },
      },
      '480': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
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
      'x-amz-target': z.literal('SageMaker.CreateProject'),
    }),
  ),
  validator('json', CreateProjectInputSchema),
  (c) => { throw new Error('Not implemented') },
)
