import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessCreateProfileHandler } from '../routes'

export const xAmzTargetAlexaForBusinessCreateProfileHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateProfile',
  postXAmzTargetAlexaForBusinessCreateProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
