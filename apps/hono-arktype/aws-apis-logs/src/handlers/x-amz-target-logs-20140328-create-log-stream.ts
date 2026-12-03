import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateLogStreamRequestSchema } from '../components'

export const xAmzTargetLogs20140328CreateLogStreamHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.CreateLogStream',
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
      'x-amz-target': "'Logs_20140328.CreateLogStream'",
    }),
  ),
  sValidator('json', CreateLogStreamRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
