import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListCandidatesForAutoMLJobRequestSchema } from '../components'

export const xAmzTargetSageMakerListCandidatesForAutoMlJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob',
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
      'x-amz-target': "'SageMaker.ListCandidatesForAutoMLJob'",
    }),
  ),
  sValidator('json', ListCandidatesForAutoMLJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
