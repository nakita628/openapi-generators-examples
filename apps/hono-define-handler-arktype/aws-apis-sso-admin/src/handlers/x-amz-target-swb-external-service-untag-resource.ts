import { Hono } from 'hono'
import { postXAmzTargetSWBExternalServiceUntagResourceHandler } from '../routes'

export const xAmzTargetSwbExternalServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=SWBExternalService.UntagResource',
  postXAmzTargetSWBExternalServiceUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
