import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessCreateNetworkProfileHandler } from '../routes'

export const xAmzTargetAlexaForBusinessCreateNetworkProfileHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile',
  postXAmzTargetAlexaForBusinessCreateNetworkProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
