import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessSearchDevicesHandler } from '../routes'

export const xAmzTargetAlexaForBusinessSearchDevicesHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.SearchDevices',
  postXAmzTargetAlexaForBusinessSearchDevicesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
