import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NotFoundExceptionSchema,
  GetNetworkProfileResponseSchema,
  GetNetworkProfileRequestSchema,
  InvalidSecretsManagerResourceExceptionSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessGetNetworkProfileHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetNetworkProfile',
  describeRoute({
    operationId: 'GetNetworkProfile',
    description: 'Gets the network profile details by the network profile ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetNetworkProfileResponseSchema) } },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidSecretsManagerResourceException',
        content: {
          'application/json': { schema: resolver(InvalidSecretsManagerResourceExceptionSchema) },
        },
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
      'x-amz-target': z.literal('AlexaForBusiness.GetNetworkProfile'),
    }),
  ),
  validator('json', GetNetworkProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
