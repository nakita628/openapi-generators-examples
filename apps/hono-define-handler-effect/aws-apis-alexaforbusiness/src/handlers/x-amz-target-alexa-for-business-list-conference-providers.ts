import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessListConferenceProvidersHandler } from '../routes'

export const xAmzTargetAlexaForBusinessListConferenceProvidersHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ListConferenceProviders',
  postXAmzTargetAlexaForBusinessListConferenceProvidersHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
