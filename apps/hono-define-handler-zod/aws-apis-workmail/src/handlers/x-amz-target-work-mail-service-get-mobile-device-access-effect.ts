import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceGetMobileDeviceAccessEffectHandler } from '../routes'

export const xAmzTargetWorkMailServiceGetMobileDeviceAccessEffectHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect',
  postXAmzTargetWorkMailServiceGetMobileDeviceAccessEffectHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
