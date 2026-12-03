import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessUpdateProfileHandler } from '../routes'

export const xAmzTargetAlexaForBusinessUpdateProfileHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateProfile',
  postXAmzTargetAlexaForBusinessUpdateProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
