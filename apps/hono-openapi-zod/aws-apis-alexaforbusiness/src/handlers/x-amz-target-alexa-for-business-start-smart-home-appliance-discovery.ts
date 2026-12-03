import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AlexaForBusiness.StartSmartHomeApplianceDiscovery'),
    }),
  ),
  validator('json', StartSmartHomeApplianceDiscoveryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
