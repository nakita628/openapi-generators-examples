import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundExceptionSchema,
  StartSmartHomeApplianceDiscoveryResponseSchema,
  StartSmartHomeApplianceDiscoveryRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscoveryHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery',
  describeRoute({
    operationId: 'StartSmartHomeApplianceDiscovery',
    description: 'Initiates the discovery of any smart home appliances associated with the room.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(StartSmartHomeApplianceDiscoveryResponseSchema) },
        },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.StartSmartHomeApplianceDiscovery'",
    }),
  ),
  validator('json', StartSmartHomeApplianceDiscoveryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
