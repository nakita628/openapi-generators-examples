import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessDeleteNetworkProfileHandler } from '../routes'

export const xAmzTargetAlexaForBusinessDeleteNetworkProfileHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile',
  postXAmzTargetAlexaForBusinessDeleteNetworkProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
