import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMCreateAssociationBatchHandler } from '../routes'

export const xAmzTargetAmazonSsmCreateAssociationBatchHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CreateAssociationBatch',
  postXAmzTargetAmazonSSMCreateAssociationBatchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
