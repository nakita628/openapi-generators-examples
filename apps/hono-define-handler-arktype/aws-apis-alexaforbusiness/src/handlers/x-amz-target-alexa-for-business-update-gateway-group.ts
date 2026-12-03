import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessUpdateGatewayGroupHandler } from '../routes'

export const xAmzTargetAlexaForBusinessUpdateGatewayGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup',
  postXAmzTargetAlexaForBusinessUpdateGatewayGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
