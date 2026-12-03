import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMResumeSessionHandler } from '../routes'

export const xAmzTargetAmazonSsmResumeSessionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ResumeSession',
  postXAmzTargetAmazonSSMResumeSessionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
