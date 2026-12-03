import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDeleteActivationHandler } from '../routes'

export const xAmzTargetAmazonSsmDeleteActivationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteActivation',
  postXAmzTargetAmazonSSMDeleteActivationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
