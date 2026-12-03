import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessSendAnnouncementHandler } from '../routes'

export const xAmzTargetAlexaForBusinessSendAnnouncementHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.SendAnnouncement',
  postXAmzTargetAlexaForBusinessSendAnnouncementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
