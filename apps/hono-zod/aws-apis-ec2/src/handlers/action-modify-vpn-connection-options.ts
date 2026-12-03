import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionModifyVpnConnectionOptionsHandler = new Hono()
  .get(
    '/#Action=ModifyVpnConnectionOptions',
    sValidator(
      'query',
      z.object({
        VpnConnectionId: z.string(),
        LocalIpv4NetworkCidr: z.string().exactOptional(),
        RemoteIpv4NetworkCidr: z.string().exactOptional(),
        LocalIpv6NetworkCidr: z.string().exactOptional(),
        RemoteIpv6NetworkCidr: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('ModifyVpnConnectionOptions'),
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
    '/#Action=ModifyVpnConnectionOptions',
    sValidator(
      'query',
      z.object({
        Action: z.literal('ModifyVpnConnectionOptions'),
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
