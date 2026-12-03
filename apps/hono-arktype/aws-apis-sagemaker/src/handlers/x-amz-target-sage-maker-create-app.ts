import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateAppRequestSchema } from '../components'

export const xAmzTargetSageMakerCreateAppHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateApp',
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
      'x-amz-target': "'SageMaker.CreateApp'",
    }),
  ),
  sValidator('json', CreateAppRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
