import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteActionRequestSchema } from '../components'

export const xAmzTargetSageMakerDeleteActionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteAction',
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
      'x-amz-target': "'SageMaker.DeleteAction'",
    }),
  ),
  sValidator('json', DeleteActionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
