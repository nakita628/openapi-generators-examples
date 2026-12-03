import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  ValidationExceptionSchema,
  GetRegistryScanningConfigurationResponseSchema,
  GetRegistryScanningConfigurationRequestSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921GetRegistryScanningConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryScanningConfiguration',
    describeRoute({
      operationId: 'GetRegistryScanningConfiguration',
      description: 'Retrieves the scanning configuration for a registry.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(GetRegistryScanningConfigurationResponseSchema),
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal(
          'AmazonEC2ContainerRegistry_V20150921.GetRegistryScanningConfiguration',
        ),
      }),
    ),
    validator('json', GetRegistryScanningConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
