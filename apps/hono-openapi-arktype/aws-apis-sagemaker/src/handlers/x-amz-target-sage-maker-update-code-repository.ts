import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { UpdateCodeRepositoryOutputSchema, UpdateCodeRepositoryInputSchema } from '../components'

export const xAmzTargetSageMakerUpdateCodeRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateCodeRepository',
  describeRoute({
    operationId: 'UpdateCodeRepository',
    description: 'Updates the specified Git repository with the specified values.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateCodeRepositoryOutputSchema) } },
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
      'x-amz-target': "'SageMaker.UpdateCodeRepository'",
    }),
  ),
  validator('json', UpdateCodeRepositoryInputSchema),
  (c) => { throw new Error('Not implemented') },
)
