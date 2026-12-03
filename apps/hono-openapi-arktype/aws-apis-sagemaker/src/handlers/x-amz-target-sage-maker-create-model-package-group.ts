import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceLimitExceededSchema,
  CreateModelPackageGroupOutputSchema,
  CreateModelPackageGroupInputSchema,
} from '../components'

export const xAmzTargetSageMakerCreateModelPackageGroupHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateModelPackageGroup',
  describeRoute({
    operationId: 'CreateModelPackageGroup',
    description: 'Creates a model group. A model group contains a group of model versions.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateModelPackageGroupOutputSchema) } },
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
      'x-amz-target': "'SageMaker.CreateModelPackageGroup'",
    }),
  ),
  validator('json', CreateModelPackageGroupInputSchema),
  (c) => { throw new Error('Not implemented') },
)
