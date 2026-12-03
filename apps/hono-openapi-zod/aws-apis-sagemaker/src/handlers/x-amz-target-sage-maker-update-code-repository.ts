import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.UpdateCodeRepository'),
    }),
  ),
  validator('json', UpdateCodeRepositoryInputSchema),
  (c) => { throw new Error('Not implemented') },
)
