import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessUpdateDeviceHandler } from '../routes'

export const xAmzTargetAlexaForBusinessUpdateDeviceHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateDevice',
  postXAmzTargetAlexaForBusinessUpdateDeviceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
