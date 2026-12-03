import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessStartDeviceSyncHandler } from '../routes'

export const xAmzTargetAlexaForBusinessStartDeviceSyncHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.StartDeviceSync',
  postXAmzTargetAlexaForBusinessStartDeviceSyncHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
