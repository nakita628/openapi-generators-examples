import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessRegisterAVSDeviceHandler } from '../routes'

export const xAmzTargetAlexaForBusinessRegisterAvsDeviceHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice',
  postXAmzTargetAlexaForBusinessRegisterAVSDeviceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
