import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessDeleteGatewayGroupHandler } from '../routes'

export const xAmzTargetAlexaForBusinessDeleteGatewayGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup',
  postXAmzTargetAlexaForBusinessDeleteGatewayGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
