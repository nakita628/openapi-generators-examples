import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionListAllowedNodeTypeModificationsHandler = new Hono()
  .get(
    '/#Action=ListAllowedNodeTypeModifications',
    sValidator(
      'query',
      v.object({
        CacheClusterId: v.optional(v.string()),
        ReplicationGroupId: v.optional(v.string()),
        Action: v.literal('ListAllowedNodeTypeModifications'),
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
    '/#Action=ListAllowedNodeTypeModifications',
    sValidator(
      'query',
      v.object({
        Action: v.literal('ListAllowedNodeTypeModifications'),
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
