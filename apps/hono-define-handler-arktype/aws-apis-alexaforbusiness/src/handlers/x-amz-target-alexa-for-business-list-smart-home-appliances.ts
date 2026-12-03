import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessListSmartHomeAppliancesHandler } from '../routes'

export const xAmzTargetAlexaForBusinessListSmartHomeAppliancesHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances',
  postXAmzTargetAlexaForBusinessListSmartHomeAppliancesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
