import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetRelationalDatabaseSnapshotRequestSchema } from '../components'

export const xAmzTargetLightsail20161128GetRelationalDatabaseSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshot',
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
      'x-amz-target': "'Lightsail_20161128.GetRelationalDatabaseSnapshot'",
    }),
  ),
  sValidator('json', GetRelationalDatabaseSnapshotRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
