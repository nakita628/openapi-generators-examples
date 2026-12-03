import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  ValidationExceptionSchema,
  PutRegistryScanningConfigurationResponseSchema,
  PutRegistryScanningConfigurationRequestSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921PutRegistryScanningConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration',
    describeRoute({
      operationId: 'PutRegistryScanningConfiguration',
      description: 'Creates or updates the scanning configuration for your private registry.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(PutRegistryScanningConfigurationResponseSchema),
            },
          },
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
        'x-amz-target': v.literal(
          'AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration',
        ),
      }),
    ),
    validator('json', PutRegistryScanningConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
