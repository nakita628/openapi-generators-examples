import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessCreateBusinessReportScheduleHandler } from '../routes'

export const xAmzTargetAlexaForBusinessCreateBusinessReportScheduleHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule',
  postXAmzTargetAlexaForBusinessCreateBusinessReportScheduleHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
