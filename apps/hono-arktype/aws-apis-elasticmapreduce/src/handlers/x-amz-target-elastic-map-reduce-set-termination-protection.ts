import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SetTerminationProtectionInputSchema } from '../components'

export const xAmzTargetElasticMapReduceSetTerminationProtectionHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.SetTerminationProtection',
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
      'x-amz-target': "'ElasticMapReduce.SetTerminationProtection'",
    }),
  ),
  sValidator('json', SetTerminationProtectionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
