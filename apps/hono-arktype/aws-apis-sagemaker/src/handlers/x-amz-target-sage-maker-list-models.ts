import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListModelsInputSchema } from '../components'

export const xAmzTargetSageMakerListModelsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModels',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.ListModels'",
    }),
  ),
  sValidator('json', ListModelsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
