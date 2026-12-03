import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscoveryHandler } from '../routes'

export const xAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscoveryHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery',
  postXAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscoveryHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
