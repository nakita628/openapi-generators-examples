import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessListGatewaysHandler } from '../routes'

export const xAmzTargetAlexaForBusinessListGatewaysHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ListGateways',
  postXAmzTargetAlexaForBusinessListGatewaysHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
