import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartAccessLoggingInputSchema } from '../components'

export const xAmzTargetMediaStore20170901StartAccessLoggingHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.StartAccessLogging',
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
      'x-amz-target': "'MediaStore_20170901.StartAccessLogging'",
    }),
  ),
  sValidator('json', StartAccessLoggingInputSchema),
  (c) => { throw new Error('Not implemented') },
)
