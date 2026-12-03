import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113SubmitContainerStateChangeHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113SubmitContainerStateChangeHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.SubmitContainerStateChange',
    postXAmzTargetAmazonEC2ContainerServiceV20141113SubmitContainerStateChangeHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
