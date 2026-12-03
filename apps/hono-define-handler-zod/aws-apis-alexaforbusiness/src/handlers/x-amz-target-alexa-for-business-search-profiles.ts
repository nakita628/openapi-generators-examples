import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessSearchProfilesHandler } from '../routes'

export const xAmzTargetAlexaForBusinessSearchProfilesHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.SearchProfiles',
  postXAmzTargetAlexaForBusinessSearchProfilesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
