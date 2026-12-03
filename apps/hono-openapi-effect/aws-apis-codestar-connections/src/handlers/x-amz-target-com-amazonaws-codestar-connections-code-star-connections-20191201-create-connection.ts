import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CreateConnectionOutputSchema,
  CreateConnectionInputSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceUnavailableExceptionSchema,
} from '../components'

export const xAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateConnectionHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection',
    describeRoute({
      operationId: 'CreateConnection',
      description:
        'Creates a connection that can then be given to other AWS services like CodePipeline so that it can access third-party code repositories. The connection is in pending status until the third-party connection handshake is completed from the console.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateConnectionOutputSchema)),
            },
          },
        },
        '480': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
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
          'x-amz-target': Schema.Literal(
            'com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateConnectionInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
