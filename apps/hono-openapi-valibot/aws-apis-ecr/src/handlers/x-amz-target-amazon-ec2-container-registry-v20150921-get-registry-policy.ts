import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  ValidationExceptionSchema,
  RegistryPolicyNotFoundExceptionSchema,
  GetRegistryPolicyResponseSchema,
  GetRegistryPolicyRequestSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921GetRegistryPolicyHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryPolicy',
    describeRoute({
      operationId: 'GetRegistryPolicy',
      description: 'Retrieves the permissions policy for a registry.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetRegistryPolicyResponseSchema) } },
        },
        '480': {
          description: 'ServerException',
          content: { 'application/json': { schema: resolver(ServerExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'RegistryPolicyNotFoundException',
          content: {
            'application/json': { schema: resolver(RegistryPolicyNotFoundExceptionSchema) },
          },
        },
        '483': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.GetRegistryPolicy'),
      }),
    ),
    validator('json', GetRegistryPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
