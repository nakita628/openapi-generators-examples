import { Hono } from 'hono'
import { postXAmzTargetBaldrApiServiceCopyBackupToRegionHandler } from '../routes'

export const xAmzTargetBaldrApiServiceCopyBackupToRegionHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.CopyBackupToRegion',
  postXAmzTargetBaldrApiServiceCopyBackupToRegionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
