import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessGetGatewayGroupHandler } from '../routes'

export const xAmzTargetAlexaForBusinessGetGatewayGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetGatewayGroup',
  postXAmzTargetAlexaForBusinessGetGatewayGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
