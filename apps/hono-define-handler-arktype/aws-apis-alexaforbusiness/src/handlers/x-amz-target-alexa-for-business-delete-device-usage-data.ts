import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessDeleteDeviceUsageDataHandler } from '../routes'

export const xAmzTargetAlexaForBusinessDeleteDeviceUsageDataHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData',
  postXAmzTargetAlexaForBusinessDeleteDeviceUsageDataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
