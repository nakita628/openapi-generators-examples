import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessTagResourceHandler } from '../routes'

export const xAmzTargetAlexaForBusinessTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.TagResource',
  postXAmzTargetAlexaForBusinessTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
