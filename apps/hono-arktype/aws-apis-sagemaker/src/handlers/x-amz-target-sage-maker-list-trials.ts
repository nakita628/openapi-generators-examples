import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListTrialsRequestSchema } from '../components'

export const xAmzTargetSageMakerListTrialsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListTrials',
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
      'x-amz-target': "'SageMaker.ListTrials'",
    }),
  ),
  sValidator('json', ListTrialsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
