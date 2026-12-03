import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ModifyReplicationTaskMessageSchema } from '../components'

export const xAmzTargetAmazonDmSv20160101ModifyReplicationTaskHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask',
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
      'x-amz-target': "'AmazonDMSv20160101.ModifyReplicationTask'",
    }),
  ),
  sValidator('json', ModifyReplicationTaskMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
