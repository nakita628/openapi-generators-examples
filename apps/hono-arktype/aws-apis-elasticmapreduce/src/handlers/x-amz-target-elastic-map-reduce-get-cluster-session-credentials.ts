import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetClusterSessionCredentialsInputSchema } from '../components'

export const xAmzTargetElasticMapReduceGetClusterSessionCredentialsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials',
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
      'x-amz-target': "'ElasticMapReduce.GetClusterSessionCredentials'",
    }),
  ),
  sValidator('json', GetClusterSessionCredentialsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
