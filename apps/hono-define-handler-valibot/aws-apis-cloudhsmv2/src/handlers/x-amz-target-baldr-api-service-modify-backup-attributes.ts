import { Hono } from 'hono'
import { postXAmzTargetBaldrApiServiceModifyBackupAttributesHandler } from '../routes'

export const xAmzTargetBaldrApiServiceModifyBackupAttributesHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.ModifyBackupAttributes',
  postXAmzTargetBaldrApiServiceModifyBackupAttributesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
