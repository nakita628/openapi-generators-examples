import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateTrialRequestSchema } from '../components'

export const xAmzTargetSageMakerCreateTrialHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateTrial',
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
      'x-amz-target': "'SageMaker.CreateTrial'",
    }),
  ),
  sValidator('json', CreateTrialRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
