import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113SubmitTaskStateChangeHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113SubmitTaskStateChangeHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.SubmitTaskStateChange',
    postXAmzTargetAmazonEC2ContainerServiceV20141113SubmitTaskStateChangeHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
