import { Hono } from 'hono'
import { postXAmzTargetAnyScaleFrontendServiceRegisterScalableTargetHandler } from '../routes'

export const xAmzTargetAnyScaleFrontendServiceRegisterScalableTargetHandler = new Hono().post(
  '/#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget',
  postXAmzTargetAnyScaleFrontendServiceRegisterScalableTargetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
