import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessGetGatewayHandler } from '../routes'

export const xAmzTargetAlexaForBusinessGetGatewayHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetGateway',
  postXAmzTargetAlexaForBusinessGetGatewayHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
