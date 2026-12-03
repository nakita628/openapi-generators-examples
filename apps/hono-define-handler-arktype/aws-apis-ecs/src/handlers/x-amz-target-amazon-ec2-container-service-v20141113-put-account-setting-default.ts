import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113PutAccountSettingDefaultHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113PutAccountSettingDefaultHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.PutAccountSettingDefault',
    postXAmzTargetAmazonEC2ContainerServiceV20141113PutAccountSettingDefaultHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
