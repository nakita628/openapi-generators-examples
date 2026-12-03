import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetBlockPublicAccessConfigurationInputSchema } from '../components'

export const xAmzTargetElasticMapReduceGetBlockPublicAccessConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration',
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
      'x-amz-target': "'ElasticMapReduce.GetBlockPublicAccessConfiguration'",
    }),
  ),
  sValidator('json', GetBlockPublicAccessConfigurationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
