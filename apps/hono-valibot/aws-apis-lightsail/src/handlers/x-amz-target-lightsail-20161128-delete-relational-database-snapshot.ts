import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DeleteRelationalDatabaseSnapshotRequestSchema } from '../components'

export const xAmzTargetLightsail20161128DeleteRelationalDatabaseSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabaseSnapshot',
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Lightsail_20161128.DeleteRelationalDatabaseSnapshot'),
    }),
  ),
  sValidator('json', DeleteRelationalDatabaseSnapshotRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
