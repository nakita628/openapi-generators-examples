import { Hono } from 'hono'
import { postXAmzTargetAnyScaleFrontendServiceDeregisterScalableTargetHandler } from '../routes'

export const xAmzTargetAnyScaleFrontendServiceDeregisterScalableTargetHandler = new Hono().post(
  '/#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget',
  postXAmzTargetAnyScaleFrontendServiceDeregisterScalableTargetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
