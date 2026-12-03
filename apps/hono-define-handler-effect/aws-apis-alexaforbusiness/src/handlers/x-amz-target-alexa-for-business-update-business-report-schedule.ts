import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessUpdateBusinessReportScheduleHandler } from '../routes'

export const xAmzTargetAlexaForBusinessUpdateBusinessReportScheduleHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule',
  postXAmzTargetAlexaForBusinessUpdateBusinessReportScheduleHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
