import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateContextRequestSchema } from '../components'

export const xAmzTargetSageMakerUpdateContextHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateContext',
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
      'x-amz-target': "'SageMaker.UpdateContext'",
    }),
  ),
  sValidator('json', UpdateContextRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
