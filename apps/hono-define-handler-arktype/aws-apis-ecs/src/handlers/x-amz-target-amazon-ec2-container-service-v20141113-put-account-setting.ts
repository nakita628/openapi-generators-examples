import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113PutAccountSettingHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113PutAccountSettingHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.PutAccountSetting',
  postXAmzTargetAmazonEC2ContainerServiceV20141113PutAccountSettingHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
