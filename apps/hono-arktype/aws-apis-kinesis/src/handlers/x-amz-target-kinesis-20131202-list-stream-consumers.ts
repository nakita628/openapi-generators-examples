import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListStreamConsumersInputSchema } from '../components'

export const xAmzTargetKinesis20131202ListStreamConsumersHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.ListStreamConsumers',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'Kinesis_20131202.ListStreamConsumers'",
    }),
  ),
  sValidator('json', ListStreamConsumersInputSchema),
  (c) => { throw new Error('Not implemented') },
)
