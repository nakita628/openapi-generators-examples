import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113ListAccountSettingsHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113ListAccountSettingsHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListAccountSettings',
    postXAmzTargetAmazonEC2ContainerServiceV20141113ListAccountSettingsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
