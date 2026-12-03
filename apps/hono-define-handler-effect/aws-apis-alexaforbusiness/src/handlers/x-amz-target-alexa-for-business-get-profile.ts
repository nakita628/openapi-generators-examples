import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessGetProfileHandler } from '../routes'

export const xAmzTargetAlexaForBusinessGetProfileHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetProfile',
  postXAmzTargetAlexaForBusinessGetProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
