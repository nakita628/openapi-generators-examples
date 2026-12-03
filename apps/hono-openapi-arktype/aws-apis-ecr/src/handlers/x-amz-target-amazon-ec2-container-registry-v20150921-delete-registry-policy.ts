import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  ValidationExceptionSchema,
  DeleteRegistryPolicyResponseSchema,
  DeleteRegistryPolicyRequestSchema,
  RegistryPolicyNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921DeleteRegistryPolicyHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRegistryPolicy',
    describeRoute({
      operationId: 'DeleteRegistryPolicy',
      description: 'Deletes the registry permissions policy.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteRegistryPolicyResponseSchema) } },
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerRegistry_V20150921.DeleteRegistryPolicy'",
      }),
    ),
    validator('json', DeleteRegistryPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
