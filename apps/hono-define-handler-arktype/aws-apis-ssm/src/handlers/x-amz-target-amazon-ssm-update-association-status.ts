import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMUpdateAssociationStatusHandler } from '../routes'

export const xAmzTargetAmazonSsmUpdateAssociationStatusHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateAssociationStatus',
  postXAmzTargetAmazonSSMUpdateAssociationStatusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
