import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteCodeRepositoryInputSchema } from '../components'

export const xAmzTargetSageMakerDeleteCodeRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteCodeRepository',
  describeRoute({
    operationId: 'DeleteCodeRepository',
    description: 'Deletes the specified Git repository from your account.',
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
      'x-amz-target': "'SageMaker.DeleteCodeRepository'",
    }),
  ),
  validator('json', DeleteCodeRepositoryInputSchema),
  (c) => { throw new Error('Not implemented') },
)
