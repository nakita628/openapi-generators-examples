import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessListGatewayGroupsHandler } from '../routes'

export const xAmzTargetAlexaForBusinessListGatewayGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ListGatewayGroups',
  postXAmzTargetAlexaForBusinessListGatewayGroupsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
