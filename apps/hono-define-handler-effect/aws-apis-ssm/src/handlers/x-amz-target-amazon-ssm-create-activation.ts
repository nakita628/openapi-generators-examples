import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMCreateActivationHandler } from '../routes'

export const xAmzTargetAmazonSsmCreateActivationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CreateActivation',
  postXAmzTargetAmazonSSMCreateActivationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
