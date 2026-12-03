import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DedicatedHostIdSchema } from '../components'

export const actionModifyHostsHandler = new Hono()
  .get(
    '/#Action=ModifyHosts',
    sValidator(
      'query',
      v.object({
        AutoPlacement: v.optional(v.picklist(['on', 'off'])),
        HostId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([DedicatedHostIdSchema, v.any()])),
        ),
        HostRecovery: v.optional(v.picklist(['on', 'off'])),
        InstanceType: v.optional(v.string()),
        InstanceFamily: v.optional(v.string()),
        HostMaintenance: v.optional(v.picklist(['on', 'off'])),
        Action: v.literal('ModifyHosts'),
        Version: v.literal('2016-11-15'),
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
    '/#Action=ModifyHosts',
    sValidator(
      'query',
      v.object({ Action: v.literal('ModifyHosts'), Version: v.literal('2016-11-15') }),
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
