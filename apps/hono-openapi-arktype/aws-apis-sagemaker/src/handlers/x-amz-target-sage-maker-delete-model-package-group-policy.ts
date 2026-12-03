import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteModelPackageGroupPolicyInputSchema } from '../components'

export const xAmzTargetSageMakerDeleteModelPackageGroupPolicyHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy',
  describeRoute({
    operationId: 'DeleteModelPackageGroupPolicy',
    description: 'Deletes a model group resource policy.',
    responses: { '200': { description: 'Success' } },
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
      'x-amz-target': "'SageMaker.DeleteModelPackageGroupPolicy'",
    }),
  ),
  validator('json', DeleteModelPackageGroupPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
