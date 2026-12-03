import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMResetServiceSettingHandler } from '../routes'

export const xAmzTargetAmazonSsmResetServiceSettingHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ResetServiceSetting',
  postXAmzTargetAmazonSSMResetServiceSettingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
