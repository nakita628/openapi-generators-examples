import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  RepositoryNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  BatchGetRepositoryScanningConfigurationResponseSchema,
  BatchGetRepositoryScanningConfigurationRequestSchema,
  ValidationExceptionSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921BatchGetRepositoryScanningConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetRepositoryScanningConfiguration',
    describeRoute({
      operationId: 'BatchGetRepositoryScanningConfiguration',
      description: 'Gets the scanning configuration for one or more repositories.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(BatchGetRepositoryScanningConfigurationResponseSchema),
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
          description: 'RepositoryNotFoundException',
          content: { 'application/json': { schema: resolver(RepositoryNotFoundExceptionSchema) } },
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
        'x-amz-target':
          "'AmazonEC2ContainerRegistry_V20150921.BatchGetRepositoryScanningConfiguration'",
      }),
    ),
    validator('json', BatchGetRepositoryScanningConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
