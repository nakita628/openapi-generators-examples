import { Elysia } from 'elysia'
import {
  ArnSchema,
  NotFoundExceptionSchema,
  StartSmartHomeApplianceDiscoveryRequestSchema,
  StartSmartHomeApplianceDiscoveryResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessStartsmarthomeappliancediscoveryModel } from './model'

export const xAmzTargetAlexaforbusinessStartsmarthomeappliancediscovery = new Elysia()
  .model({
    Arn: ArnSchema,
    NotFoundException: NotFoundExceptionSchema,
    StartSmartHomeApplianceDiscoveryRequest: StartSmartHomeApplianceDiscoveryRequestSchema,
    StartSmartHomeApplianceDiscoveryResponse: StartSmartHomeApplianceDiscoveryResponseSchema,
  })
  .post(
    '/#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAlexaforbusinessStartsmarthomeappliancediscoveryModel.StartSmartHomeApplianceDiscoveryHeaders,
      body: 'StartSmartHomeApplianceDiscoveryRequest',
      response: { 200: 'StartSmartHomeApplianceDiscoveryResponse', 480: 'NotFoundException' },
      detail: {
        tags: [],
        description:
          'Initiates the discovery of any smart home appliances associated with the room.',
        operationId: 'StartSmartHomeApplianceDiscovery',
      },
    },
  )
