import { Hono } from 'hono'
import { postXAmzTargetAnyScaleFrontendServicePutScheduledActionHandler } from '../routes'

export const xAmzTargetAnyScaleFrontendServicePutScheduledActionHandler = new Hono().post(
  '/#X-Amz-Target=AnyScaleFrontendService.PutScheduledAction',
  postXAmzTargetAnyScaleFrontendServicePutScheduledActionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
