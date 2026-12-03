import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateStudioInputSchema } from '../components'

export const xAmzTargetElasticMapReduceCreateStudioHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.CreateStudio',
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
      'x-amz-target': "'ElasticMapReduce.CreateStudio'",
    }),
  ),
  sValidator('json', CreateStudioInputSchema),
  (c) => { throw new Error('Not implemented') },
)
