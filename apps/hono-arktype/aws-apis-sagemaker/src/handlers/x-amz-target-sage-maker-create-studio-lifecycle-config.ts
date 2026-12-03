import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateStudioLifecycleConfigRequestSchema } from '../components'

export const xAmzTargetSageMakerCreateStudioLifecycleConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig',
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
      'x-amz-target': "'SageMaker.CreateStudioLifecycleConfig'",
    }),
  ),
  sValidator('json', CreateStudioLifecycleConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
