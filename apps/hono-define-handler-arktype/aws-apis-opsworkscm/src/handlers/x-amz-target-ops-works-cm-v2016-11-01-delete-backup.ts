import { Hono } from 'hono'
import { postXAmzTargetOpsWorksCMV20161101DeleteBackupHandler } from '../routes'

export const xAmzTargetOpsWorksCmV20161101DeleteBackupHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup',
  postXAmzTargetOpsWorksCMV20161101DeleteBackupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
