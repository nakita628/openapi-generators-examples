import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetParametersByPathHandler } from '../routes'

export const xAmzTargetAmazonSsmGetParametersByPathHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetParametersByPath',
  postXAmzTargetAmazonSSMGetParametersByPathHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
