import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113SubmitAttachmentStateChangesHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113SubmitAttachmentStateChangesHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.SubmitAttachmentStateChanges',
    postXAmzTargetAmazonEC2ContainerServiceV20141113SubmitAttachmentStateChangesHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
