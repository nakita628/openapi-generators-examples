import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessGetNetworkProfileHandler } from '../routes'

export const xAmzTargetAlexaForBusinessGetNetworkProfileHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetNetworkProfile',
  postXAmzTargetAlexaForBusinessGetNetworkProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
