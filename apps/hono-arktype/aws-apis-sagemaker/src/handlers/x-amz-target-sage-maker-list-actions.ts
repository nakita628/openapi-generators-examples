import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListActionsRequestSchema } from '../components'

export const xAmzTargetSageMakerListActionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListActions',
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
      'x-amz-target': "'SageMaker.ListActions'",
    }),
  ),
  sValidator('json', ListActionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
