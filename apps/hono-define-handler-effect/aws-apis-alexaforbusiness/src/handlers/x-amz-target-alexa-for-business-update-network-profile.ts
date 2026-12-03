import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessUpdateNetworkProfileHandler } from '../routes'

export const xAmzTargetAlexaForBusinessUpdateNetworkProfileHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile',
  postXAmzTargetAlexaForBusinessUpdateNetworkProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
