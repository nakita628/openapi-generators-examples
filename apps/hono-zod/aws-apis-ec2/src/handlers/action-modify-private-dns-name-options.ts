import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionModifyPrivateDnsNameOptionsHandler = new Hono()
  .get(
    '/#Action=ModifyPrivateDnsNameOptions',
    sValidator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        InstanceId: z.string(),
        PrivateDnsHostnameType: z.enum(['ip-name', 'resource-name']).exactOptional(),
        EnableResourceNameDnsARecord: z.stringbool().exactOptional(),
        EnableResourceNameDnsAAAARecord: z.stringbool().exactOptional(),
        Action: z.literal('ModifyPrivateDnsNameOptions'),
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
    '/#Action=ModifyPrivateDnsNameOptions',
    sValidator(
      'query',
      z.object({
        Action: z.literal('ModifyPrivateDnsNameOptions'),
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
