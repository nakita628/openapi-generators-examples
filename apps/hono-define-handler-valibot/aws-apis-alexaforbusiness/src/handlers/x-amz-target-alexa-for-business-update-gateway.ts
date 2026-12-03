import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessUpdateGatewayHandler } from '../routes'

export const xAmzTargetAlexaForBusinessUpdateGatewayHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateGateway',
  postXAmzTargetAlexaForBusinessUpdateGatewayHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
