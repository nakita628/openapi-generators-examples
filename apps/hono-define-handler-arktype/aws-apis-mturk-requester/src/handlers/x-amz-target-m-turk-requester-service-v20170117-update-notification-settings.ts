import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettingsHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettingsHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings',
    postXAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettingsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
