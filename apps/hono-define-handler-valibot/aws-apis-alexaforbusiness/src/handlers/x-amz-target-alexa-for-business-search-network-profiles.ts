import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessSearchNetworkProfilesHandler } from '../routes'

export const xAmzTargetAlexaForBusinessSearchNetworkProfilesHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles',
  postXAmzTargetAlexaForBusinessSearchNetworkProfilesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
