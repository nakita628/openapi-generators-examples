import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.GetNetworkProfile'",
    }),
  ),
  validator('json', GetNetworkProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
