import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListBootstrapActionsInputSchema } from '../components'

export const xAmzTargetElasticMapReduceListBootstrapActionsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ListBootstrapActions',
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
      'x-amz-target': "'ElasticMapReduce.ListBootstrapActions'",
    }),
  ),
  sValidator('json', ListBootstrapActionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
