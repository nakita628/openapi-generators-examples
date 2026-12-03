import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteNamedQueryInputSchema } from '../components'

export const xAmzTargetAmazonAthenaDeleteNamedQueryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.DeleteNamedQuery',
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
      'x-amz-target': "'AmazonAthena.DeleteNamedQuery'",
    }),
  ),
  sValidator('json', DeleteNamedQueryInputSchema),
  (c) => { throw new Error('Not implemented') },
)
