import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListStudiosInputSchema } from '../components'

export const xAmzTargetElasticMapReduceListStudiosHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ListStudios',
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
      'x-amz-target': "'ElasticMapReduce.ListStudios'",
    }),
  ),
  sValidator('json', ListStudiosInputSchema),
  (c) => { throw new Error('Not implemented') },
)
