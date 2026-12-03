import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessUntagResourceHandler } from '../routes'

export const xAmzTargetAlexaForBusinessUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UntagResource',
  postXAmzTargetAlexaForBusinessUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
