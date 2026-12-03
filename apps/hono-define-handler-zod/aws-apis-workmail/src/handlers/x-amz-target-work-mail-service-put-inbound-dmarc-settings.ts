import { Hono } from 'hono'
import { postXAmzTargetWorkMailServicePutInboundDmarcSettingsHandler } from '../routes'

export const xAmzTargetWorkMailServicePutInboundDmarcSettingsHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.PutInboundDmarcSettings',
  postXAmzTargetWorkMailServicePutInboundDmarcSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
