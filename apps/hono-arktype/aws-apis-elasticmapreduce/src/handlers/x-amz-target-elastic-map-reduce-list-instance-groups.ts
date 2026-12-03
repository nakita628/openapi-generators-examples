import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListInstanceGroupsInputSchema } from '../components'

export const xAmzTargetElasticMapReduceListInstanceGroupsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ListInstanceGroups',
  sValidator('query', type({ 'Marker?': 'string' })),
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
      'x-amz-target': "'ElasticMapReduce.ListInstanceGroups'",
    }),
  ),
  sValidator('json', ListInstanceGroupsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
