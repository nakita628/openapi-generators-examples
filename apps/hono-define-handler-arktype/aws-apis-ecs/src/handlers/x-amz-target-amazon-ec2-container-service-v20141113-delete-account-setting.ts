import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteAccountSettingHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113DeleteAccountSettingHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeleteAccountSetting',
    postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteAccountSettingHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
