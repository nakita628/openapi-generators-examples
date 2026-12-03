import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessCreateContactHandler } from '../routes'

export const xAmzTargetAlexaForBusinessCreateContactHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateContact',
  postXAmzTargetAlexaForBusinessCreateContactHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
