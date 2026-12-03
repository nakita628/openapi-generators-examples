import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateConnectionRequestSchema } from '../components'

export const xAmzTargetAwsEventsCreateConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.CreateConnection',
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
      'x-amz-target': "'AWSEvents.CreateConnection'",
    }),
  ),
  sValidator('json', CreateConnectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
