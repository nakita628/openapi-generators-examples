import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateModelPackageInputSchema } from '../components'

export const xAmzTargetSageMakerUpdateModelPackageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateModelPackage',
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
      'x-amz-target': "'SageMaker.UpdateModelPackage'",
    }),
  ),
  sValidator('json', UpdateModelPackageInputSchema),
  (c) => { throw new Error('Not implemented') },
)
