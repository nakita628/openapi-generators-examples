import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMLabelParameterVersionHandler } from '../routes'

export const xAmzTargetAmazonSsmLabelParameterVersionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.LabelParameterVersion',
  postXAmzTargetAmazonSSMLabelParameterVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
