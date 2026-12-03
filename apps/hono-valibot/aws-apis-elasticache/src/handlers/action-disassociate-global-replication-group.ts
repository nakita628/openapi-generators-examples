import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionDisassociateGlobalReplicationGroupHandler = new Hono()
  .get(
    '/#Action=DisassociateGlobalReplicationGroup',
    sValidator(
      'query',
      v.object({
        GlobalReplicationGroupId: v.string(),
        ReplicationGroupId: v.string(),
        ReplicationGroupRegion: v.string(),
        Action: v.literal('DisassociateGlobalReplicationGroup'),
        Version: v.literal('2015-02-02'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DisassociateGlobalReplicationGroup',
    sValidator(
      'query',
      v.object({
        Action: v.literal('DisassociateGlobalReplicationGroup'),
        Version: v.literal('2015-02-02'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
