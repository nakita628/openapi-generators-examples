import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMUnlabelParameterVersionHandler } from '../routes'

export const xAmzTargetAmazonSsmUnlabelParameterVersionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UnlabelParameterVersion',
  postXAmzTargetAmazonSSMUnlabelParameterVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
