import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessListDeviceEventsHandler } from '../routes'

export const xAmzTargetAlexaForBusinessListDeviceEventsHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ListDeviceEvents',
  postXAmzTargetAlexaForBusinessListDeviceEventsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
