import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DecreaseReplicationFactorRequestSchema } from '../components'

export const xAmzTargetAmazonDaxv3DecreaseReplicationFactorHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor',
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
      'x-amz-target': "'AmazonDAXV3.DecreaseReplicationFactor'",
    }),
  ),
  sValidator('json', DecreaseReplicationFactorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
