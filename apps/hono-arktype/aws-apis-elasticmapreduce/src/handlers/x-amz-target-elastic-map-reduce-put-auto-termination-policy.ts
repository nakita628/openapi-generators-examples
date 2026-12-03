import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutAutoTerminationPolicyInputSchema } from '../components'

export const xAmzTargetElasticMapReducePutAutoTerminationPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy',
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
      'x-amz-target': "'ElasticMapReduce.PutAutoTerminationPolicy'",
    }),
  ),
  sValidator('json', PutAutoTerminationPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
