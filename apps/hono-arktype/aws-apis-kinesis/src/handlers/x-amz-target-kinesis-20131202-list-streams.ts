import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListStreamsInputSchema } from '../components'

export const xAmzTargetKinesis20131202ListStreamsHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.ListStreams',
  sValidator('query', type({ 'Limit?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'Kinesis_20131202.ListStreams'",
    }),
  ),
  sValidator('json', ListStreamsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
