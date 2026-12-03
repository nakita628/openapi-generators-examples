import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessGetContactHandler } from '../routes'

export const xAmzTargetAlexaForBusinessGetContactHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetContact',
  postXAmzTargetAlexaForBusinessGetContactHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
