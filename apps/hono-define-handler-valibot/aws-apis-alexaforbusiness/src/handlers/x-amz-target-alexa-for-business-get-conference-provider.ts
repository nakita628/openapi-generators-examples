import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessGetConferenceProviderHandler } from '../routes'

export const xAmzTargetAlexaForBusinessGetConferenceProviderHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetConferenceProvider',
  postXAmzTargetAlexaForBusinessGetConferenceProviderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
