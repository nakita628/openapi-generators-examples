import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessDeleteConferenceProviderHandler } from '../routes'

export const xAmzTargetAlexaForBusinessDeleteConferenceProviderHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider',
  postXAmzTargetAlexaForBusinessDeleteConferenceProviderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
