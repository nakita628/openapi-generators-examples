import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListApplicationSnapshotsRequestSchema } from '../components'

export const xAmzTargetKinesisAnalytics20180523ListApplicationSnapshotsHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationSnapshots',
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
      'x-amz-target': "'KinesisAnalytics_20180523.ListApplicationSnapshots'",
    }),
  ),
  sValidator('json', ListApplicationSnapshotsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
