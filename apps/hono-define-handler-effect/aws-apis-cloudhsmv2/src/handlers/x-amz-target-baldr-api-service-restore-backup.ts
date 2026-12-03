import { Hono } from 'hono'
import { postXAmzTargetBaldrApiServiceRestoreBackupHandler } from '../routes'

export const xAmzTargetBaldrApiServiceRestoreBackupHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.RestoreBackup',
  postXAmzTargetBaldrApiServiceRestoreBackupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
