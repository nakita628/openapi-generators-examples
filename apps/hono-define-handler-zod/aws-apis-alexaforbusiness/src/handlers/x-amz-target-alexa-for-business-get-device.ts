import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessGetDeviceHandler } from '../routes'

export const xAmzTargetAlexaForBusinessGetDeviceHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetDevice',
  postXAmzTargetAlexaForBusinessGetDeviceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
