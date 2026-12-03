import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateStudioInputSchema } from '../components'

export const xAmzTargetElasticMapReduceUpdateStudioHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.UpdateStudio',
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
      'x-amz-target': "'ElasticMapReduce.UpdateStudio'",
    }),
  ),
  sValidator('json', UpdateStudioInputSchema),
  (c) => { throw new Error('Not implemented') },
)
