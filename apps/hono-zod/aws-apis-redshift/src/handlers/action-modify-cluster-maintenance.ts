import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionModifyClusterMaintenanceHandler = new Hono()
  .get(
    '/#Action=ModifyClusterMaintenance',
    sValidator(
      'query',
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        DeferMaintenance: z.stringbool().exactOptional(),
        DeferMaintenanceIdentifier: z.string().max(2147483647).exactOptional(),
        DeferMaintenanceStartTime: z.iso.datetime({ offset: true }).exactOptional(),
        DeferMaintenanceEndTime: z.iso.datetime({ offset: true }).exactOptional(),
        DeferMaintenanceDuration: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Action: z.literal('ModifyClusterMaintenance'),
        Version: z.literal('2012-12-01'),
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
    '/#Action=ModifyClusterMaintenance',
    sValidator(
      'query',
      z.object({ Action: z.literal('ModifyClusterMaintenance'), Version: z.literal('2012-12-01') }),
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
