import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionApplyPendingMaintenanceActionHandler = new Hono()
  .get(
    '/#Action=ApplyPendingMaintenanceAction',
    sValidator(
      'query',
      z.object({
        ResourceIdentifier: z.string(),
        ApplyAction: z.string(),
        OptInType: z.string(),
        Action: z.literal('ApplyPendingMaintenanceAction'),
        Version: z.literal('2014-10-31'),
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
    '/#Action=ApplyPendingMaintenanceAction',
    sValidator(
      'query',
      z.object({
        Action: z.literal('ApplyPendingMaintenanceAction'),
        Version: z.literal('2014-10-31'),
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
