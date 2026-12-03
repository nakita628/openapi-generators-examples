import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionAssociateAddressHandler = new Hono()
  .get(
    '/#Action=AssociateAddress',
    sValidator(
      'query',
      z.object({
        AllocationId: z.string().exactOptional(),
        InstanceId: z.string().exactOptional(),
        PublicIp: z.string().exactOptional(),
        AllowReassociation: z.stringbool().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        NetworkInterfaceId: z.string().exactOptional(),
        PrivateIpAddress: z.string().exactOptional(),
        Action: z.literal('AssociateAddress'),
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
    '/#Action=AssociateAddress',
    sValidator(
      'query',
      z.object({ Action: z.literal('AssociateAddress'), Version: z.literal('2016-11-15') }),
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
