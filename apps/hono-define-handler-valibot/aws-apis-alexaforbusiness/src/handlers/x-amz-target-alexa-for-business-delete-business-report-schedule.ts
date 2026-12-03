import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessDeleteBusinessReportScheduleHandler } from '../routes'

export const xAmzTargetAlexaForBusinessDeleteBusinessReportScheduleHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule',
  postXAmzTargetAlexaForBusinessDeleteBusinessReportScheduleHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
