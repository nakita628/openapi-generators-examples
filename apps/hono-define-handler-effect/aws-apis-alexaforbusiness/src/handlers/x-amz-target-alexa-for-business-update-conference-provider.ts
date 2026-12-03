import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessUpdateConferenceProviderHandler } from '../routes'

export const xAmzTargetAlexaForBusinessUpdateConferenceProviderHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider',
  postXAmzTargetAlexaForBusinessUpdateConferenceProviderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
