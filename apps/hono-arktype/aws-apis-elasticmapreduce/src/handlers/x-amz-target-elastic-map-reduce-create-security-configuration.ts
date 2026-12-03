import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateSecurityConfigurationInputSchema } from '../components'

export const xAmzTargetElasticMapReduceCreateSecurityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration',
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
      'x-amz-target': "'ElasticMapReduce.CreateSecurityConfiguration'",
    }),
  ),
  sValidator('json', CreateSecurityConfigurationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
