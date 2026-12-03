import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ModifyClusterInputSchema } from '../components'

export const xAmzTargetElasticMapReduceModifyClusterHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ModifyCluster',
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
      'x-amz-target': "'ElasticMapReduce.ModifyCluster'",
    }),
  ),
  sValidator('json', ModifyClusterInputSchema),
  (c) => { throw new Error('Not implemented') },
)
