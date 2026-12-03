import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AddInstanceFleetInputSchema } from '../components'

export const xAmzTargetElasticMapReduceAddInstanceFleetHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.AddInstanceFleet',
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
      'x-amz-target': "'ElasticMapReduce.AddInstanceFleet'",
    }),
  ),
  sValidator('json', AddInstanceFleetInputSchema),
  (c) => { throw new Error('Not implemented') },
)
