import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AddIpamOperatingRegionSchema, RemoveIpamOperatingRegionSchema } from '../components'

export const actionModifyIpamResourceDiscoveryHandler = new Hono()
  .get(
    '/#Action=ModifyIpamResourceDiscovery',
    sValidator(
      'query',
      v.object({
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        IpamResourceDiscoveryId: v.string(),
        Description: v.optional(v.string()),
        AddOperatingRegion: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AddIpamOperatingRegionSchema),
            v.minLength(0),
            v.maxLength(50),
          ),
        ),
        RemoveOperatingRegion: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(RemoveIpamOperatingRegionSchema),
            v.minLength(0),
            v.maxLength(50),
          ),
        ),
        Action: v.literal('ModifyIpamResourceDiscovery'),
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
    '/#Action=ModifyIpamResourceDiscovery',
    sValidator(
      'query',
      v.object({
        Action: v.literal('ModifyIpamResourceDiscovery'),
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
