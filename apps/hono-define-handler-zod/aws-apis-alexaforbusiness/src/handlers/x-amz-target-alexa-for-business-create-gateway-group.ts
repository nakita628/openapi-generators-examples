import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessCreateGatewayGroupHandler } from '../routes'

export const xAmzTargetAlexaForBusinessCreateGatewayGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup',
  postXAmzTargetAlexaForBusinessCreateGatewayGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
