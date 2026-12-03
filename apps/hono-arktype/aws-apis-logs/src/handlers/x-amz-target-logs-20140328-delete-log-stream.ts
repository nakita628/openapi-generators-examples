import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteLogStreamRequestSchema } from '../components'

export const xAmzTargetLogs20140328DeleteLogStreamHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DeleteLogStream',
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
      'x-amz-target': "'Logs_20140328.DeleteLogStream'",
    }),
  ),
  sValidator('json', DeleteLogStreamRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
