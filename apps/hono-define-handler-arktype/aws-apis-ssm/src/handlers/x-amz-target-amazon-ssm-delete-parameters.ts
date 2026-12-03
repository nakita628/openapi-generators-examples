import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDeleteParametersHandler } from '../routes'

export const xAmzTargetAmazonSsmDeleteParametersHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteParameters',
  postXAmzTargetAmazonSSMDeleteParametersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
