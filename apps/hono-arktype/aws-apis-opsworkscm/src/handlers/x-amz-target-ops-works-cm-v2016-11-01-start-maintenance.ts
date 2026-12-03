import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartMaintenanceRequestSchema } from '../components'

export const xAmzTargetOpsWorksCmV20161101StartMaintenanceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorksCM_V2016_11_01.StartMaintenance'",
    }),
  ),
  sValidator('json', StartMaintenanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
