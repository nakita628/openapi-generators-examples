import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RunJobFlowInputSchema } from '../components'

export const xAmzTargetElasticMapReduceRunJobFlowHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.RunJobFlow',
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
      'x-amz-target': "'ElasticMapReduce.RunJobFlow'",
    }),
  ),
  sValidator('json', RunJobFlowInputSchema),
  (c) => { throw new Error('Not implemented') },
)
