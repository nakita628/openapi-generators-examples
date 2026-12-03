import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.CreateProject'",
    }),
  ),
  validator('json', CreateProjectInputSchema),
  (c) => { throw new Error('Not implemented') },
)
