import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessPutConferencePreferenceHandler } from '../routes'

export const xAmzTargetAlexaForBusinessPutConferencePreferenceHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.PutConferencePreference',
  postXAmzTargetAlexaForBusinessPutConferencePreferenceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
