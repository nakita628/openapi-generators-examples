import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StartMaintenanceRequestSchema } from '../components'

export const xAmzTargetOpsWorksCmV20161101StartMaintenanceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance',
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('OpsWorksCM_V2016_11_01.StartMaintenance'),
    }),
  ),
  sValidator('json', StartMaintenanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
