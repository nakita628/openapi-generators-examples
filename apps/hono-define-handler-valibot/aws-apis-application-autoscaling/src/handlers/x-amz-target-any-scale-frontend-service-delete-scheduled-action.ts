import { Hono } from 'hono'
import { postXAmzTargetAnyScaleFrontendServiceDeleteScheduledActionHandler } from '../routes'

export const xAmzTargetAnyScaleFrontendServiceDeleteScheduledActionHandler = new Hono().post(
  '/#X-Amz-Target=AnyScaleFrontendService.DeleteScheduledAction',
  postXAmzTargetAnyScaleFrontendServiceDeleteScheduledActionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
