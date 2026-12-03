import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetServiceSettingHandler } from '../routes'

export const xAmzTargetAmazonSsmGetServiceSettingHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetServiceSetting',
  postXAmzTargetAmazonSSMGetServiceSettingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
