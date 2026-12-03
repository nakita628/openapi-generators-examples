import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AddApplicationInputRequestSchema } from '../components'

export const xAmzTargetKinesisAnalytics20180523AddApplicationInputHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInput',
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
      'x-amz-target': "'KinesisAnalytics_20180523.AddApplicationInput'",
    }),
  ),
  sValidator('json', AddApplicationInputRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
