import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ServerExceptionSchema,
  ClientExceptionSchema,
  DiscoverPollEndpointResponseSchema,
  DiscoverPollEndpointRequestSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113DiscoverPollEndpointHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DiscoverPollEndpoint',
    describeRoute({
      operationId: 'DiscoverPollEndpoint',
      description:
        '<note> <p>This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent.</p> </note> <p>Returns an endpoint for the Amazon ECS agent to poll for updates.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DiscoverPollEndpointResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ServerException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServerExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClientExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-target': Schema.Literal('AmazonEC2ContainerServiceV20141113.DiscoverPollEndpoint'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DiscoverPollEndpointRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
