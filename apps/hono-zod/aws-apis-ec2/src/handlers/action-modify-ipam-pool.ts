import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RequestIpamResourceTagSchema } from '../components'

export const actionModifyIpamPoolHandler = new Hono()
  .get(
    '/#Action=ModifyIpamPool',
    sValidator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        IpamPoolId: z.string(),
        Description: z.string().exactOptional(),
        AutoImport: z.stringbool().exactOptional(),
        AllocationMinNetmaskLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(128),
          )
          .exactOptional(),
        AllocationMaxNetmaskLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(128),
          )
          .exactOptional(),
        AllocationDefaultNetmaskLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(128),
          )
          .exactOptional(),
        ClearAllocationDefaultNetmaskLength: z.stringbool().exactOptional(),
        AddAllocationResourceTag: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(RequestIpamResourceTagSchema, z.any())),
          )
          .exactOptional(),
        RemoveAllocationResourceTag: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(RequestIpamResourceTagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('ModifyIpamPool'),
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
    '/#Action=ModifyIpamPool',
    sValidator(
      'query',
      z.object({ Action: z.literal('ModifyIpamPool'), Version: z.literal('2016-11-15') }),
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
