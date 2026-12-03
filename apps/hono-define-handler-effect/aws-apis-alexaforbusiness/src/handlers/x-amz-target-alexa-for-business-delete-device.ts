import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessDeleteDeviceHandler } from '../routes'

export const xAmzTargetAlexaForBusinessDeleteDeviceHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteDevice',
  postXAmzTargetAlexaForBusinessDeleteDeviceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
