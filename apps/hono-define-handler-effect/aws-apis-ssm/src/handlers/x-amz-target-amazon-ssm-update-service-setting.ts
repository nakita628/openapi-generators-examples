import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMUpdateServiceSettingHandler } from '../routes'

export const xAmzTargetAmazonSsmUpdateServiceSettingHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateServiceSetting',
  postXAmzTargetAmazonSSMUpdateServiceSettingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
