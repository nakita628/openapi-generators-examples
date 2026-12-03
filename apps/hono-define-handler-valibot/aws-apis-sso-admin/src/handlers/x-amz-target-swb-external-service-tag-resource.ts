import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceTagResourceHandler } from '../routes'

export const xAmzTargetSwbExternalServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=SWBExternalService.TagResource',
  postXAmzTargetSWBExternalServiceTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
