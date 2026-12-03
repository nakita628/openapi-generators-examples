import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteAlgorithmInputSchema } from '../components'

export const xAmzTargetSageMakerDeleteAlgorithmHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteAlgorithm',
  describeRoute({
    operationId: 'DeleteAlgorithm',
    description: 'Removes the specified algorithm from your account.',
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
      'x-amz-target': "'SageMaker.DeleteAlgorithm'",
    }),
  ),
  validator('json', DeleteAlgorithmInputSchema),
  (c) => { throw new Error('Not implemented') },
)
