import { Hono } from 'hono'
import { postXAmzTargetBaldrApiServiceDeleteBackupHandler } from '../routes'

export const xAmzTargetBaldrApiServiceDeleteBackupHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.DeleteBackup',
  postXAmzTargetBaldrApiServiceDeleteBackupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
