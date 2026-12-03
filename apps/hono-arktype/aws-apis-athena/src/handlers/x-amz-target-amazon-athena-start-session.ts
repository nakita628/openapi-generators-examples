import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartSessionRequestSchema } from '../components'

export const xAmzTargetAmazonAthenaStartSessionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.StartSession',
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
      'x-amz-target': "'AmazonAthena.StartSession'",
    }),
  ),
  sValidator('json', StartSessionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
