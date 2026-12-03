import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessCreateConferenceProviderHandler } from '../routes'

export const xAmzTargetAlexaForBusinessCreateConferenceProviderHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider',
  postXAmzTargetAlexaForBusinessCreateConferenceProviderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
