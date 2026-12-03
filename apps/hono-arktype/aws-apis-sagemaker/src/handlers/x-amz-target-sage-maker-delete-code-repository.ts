import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteCodeRepositoryInputSchema } from '../components'

export const xAmzTargetSageMakerDeleteCodeRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteCodeRepository',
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
      'x-amz-target': "'SageMaker.DeleteCodeRepository'",
    }),
  ),
  sValidator('json', DeleteCodeRepositoryInputSchema),
  (c) => { throw new Error('Not implemented') },
)
