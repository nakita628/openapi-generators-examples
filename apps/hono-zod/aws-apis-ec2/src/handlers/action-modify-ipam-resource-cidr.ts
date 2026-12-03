import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionModifyIpamResourceCidrHandler = new Hono()
  .get(
    '/#Action=ModifyIpamResourceCidr',
    sValidator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        ResourceId: z.string(),
        ResourceCidr: z.string(),
        ResourceRegion: z.string(),
        CurrentIpamScopeId: z.string(),
        DestinationIpamScopeId: z.string().exactOptional(),
        Monitored: z.stringbool(),
        Action: z.literal('ModifyIpamResourceCidr'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyIpamResourceCidr',
    sValidator(
      'query',
      z.object({ Action: z.literal('ModifyIpamResourceCidr'), Version: z.literal('2016-11-15') }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
