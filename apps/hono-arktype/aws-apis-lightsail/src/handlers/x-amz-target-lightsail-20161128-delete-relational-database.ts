import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteRelationalDatabaseRequestSchema } from '../components'

export const xAmzTargetLightsail20161128DeleteRelationalDatabaseHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabase',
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
      'x-amz-target': "'Lightsail_20161128.DeleteRelationalDatabase'",
    }),
  ),
  sValidator('json', DeleteRelationalDatabaseRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
