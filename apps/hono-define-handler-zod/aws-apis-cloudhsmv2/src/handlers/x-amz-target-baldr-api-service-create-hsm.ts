import { Hono } from 'hono'
import { postXAmzTargetBaldrApiServiceCreateHsmHandler } from '../routes'

export const xAmzTargetBaldrApiServiceCreateHsmHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.CreateHsm',
  postXAmzTargetBaldrApiServiceCreateHsmHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
