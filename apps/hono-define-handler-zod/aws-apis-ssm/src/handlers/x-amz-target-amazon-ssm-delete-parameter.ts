import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDeleteParameterHandler } from '../routes'

export const xAmzTargetAmazonSsmDeleteParameterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteParameter',
  postXAmzTargetAmazonSSMDeleteParameterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
