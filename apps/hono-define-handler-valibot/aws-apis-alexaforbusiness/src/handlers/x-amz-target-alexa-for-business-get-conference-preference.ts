import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessGetConferencePreferenceHandler } from '../routes'

export const xAmzTargetAlexaForBusinessGetConferencePreferenceHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetConferencePreference',
  postXAmzTargetAlexaForBusinessGetConferencePreferenceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
