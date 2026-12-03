import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteWorkforceRequestSchema } from '../components'

export const xAmzTargetSageMakerDeleteWorkforceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteWorkforce',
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
      'x-amz-target': "'SageMaker.DeleteWorkforce'",
    }),
  ),
  sValidator('json', DeleteWorkforceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
