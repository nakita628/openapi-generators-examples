import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117SendTestEventNotificationHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117SendTestEventNotificationHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification',
    postXAmzTargetMTurkRequesterServiceV20170117SendTestEventNotificationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
