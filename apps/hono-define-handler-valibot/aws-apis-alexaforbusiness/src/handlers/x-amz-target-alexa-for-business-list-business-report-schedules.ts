import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessListBusinessReportSchedulesHandler } from '../routes'

export const xAmzTargetAlexaForBusinessListBusinessReportSchedulesHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules',
  postXAmzTargetAlexaForBusinessListBusinessReportSchedulesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
