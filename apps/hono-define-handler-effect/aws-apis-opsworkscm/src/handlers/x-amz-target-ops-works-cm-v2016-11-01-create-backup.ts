import { Hono } from 'hono'
import { postXAmzTargetOpsWorksCMV20161101CreateBackupHandler } from '../routes'

export const xAmzTargetOpsWorksCmV20161101CreateBackupHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup',
  postXAmzTargetOpsWorksCMV20161101CreateBackupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
