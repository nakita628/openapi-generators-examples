import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListInferenceExperimentsRequestSchema } from '../components'

export const xAmzTargetSageMakerListInferenceExperimentsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListInferenceExperiments',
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
      'x-amz-target': "'SageMaker.ListInferenceExperiments'",
    }),
  ),
  sValidator('json', ListInferenceExperimentsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
