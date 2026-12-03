import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateDomainRequestSchema } from '../components'

export const xAmzTargetSageMakerUpdateDomainHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateDomain',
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
      'x-amz-target': "'SageMaker.UpdateDomain'",
    }),
  ),
  sValidator('json', UpdateDomainRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
