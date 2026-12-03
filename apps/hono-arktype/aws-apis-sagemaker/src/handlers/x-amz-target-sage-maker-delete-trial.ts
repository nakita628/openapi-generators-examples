import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteTrialRequestSchema } from '../components'

export const xAmzTargetSageMakerDeleteTrialHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteTrial',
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
      'x-amz-target': "'SageMaker.DeleteTrial'",
    }),
  ),
  sValidator('json', DeleteTrialRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
