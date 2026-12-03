import { Hono } from 'hono'
import { postXAmzTargetBaldrApiServiceDeleteHsmHandler } from '../routes'

export const xAmzTargetBaldrApiServiceDeleteHsmHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.DeleteHsm',
  postXAmzTargetBaldrApiServiceDeleteHsmHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
