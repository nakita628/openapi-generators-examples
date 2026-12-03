import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteModelPackageInputSchema } from '../components'

export const xAmzTargetSageMakerDeleteModelPackageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteModelPackage',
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
      'x-amz-target': "'SageMaker.DeleteModelPackage'",
    }),
  ),
  sValidator('json', DeleteModelPackageInputSchema),
  (c) => { throw new Error('Not implemented') },
)
