import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ServerExceptionSchema,
  ClientExceptionSchema,
  InvalidParameterExceptionSchema,
  ClusterNotFoundExceptionSchema,
  UpdateClusterSettingsResponseSchema,
  UpdateClusterSettingsRequestSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113UpdateClusterSettingsHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateClusterSettings',
    describeRoute({
      operationId: 'UpdateClusterSettings',
      description: 'Modifies the settings to use for a cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateClusterSettingsResponseSchema) },
          },
        },
        '480': {
          description: 'ServerException',
          content: { 'application/json': { schema: resolver(ServerExceptionSchema) } },
        },
        '481': {
          description: 'ClientException',
          content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
        },
        '482': {
          description: 'ClusterNotFoundException',
          content: { 'application/json': { schema: resolver(ClusterNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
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
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.UpdateClusterSettings'",
      }),
    ),
    validator('json', UpdateClusterSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
