import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteDomainRequestSchema } from '../components'

export const xAmzTargetSageMakerDeleteDomainHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteDomain',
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
      'x-amz-target': "'SageMaker.DeleteDomain'",
    }),
  ),
  sValidator('json', DeleteDomainRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
