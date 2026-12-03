import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundExceptionSchema,
  DeleteConnectionOutputSchema,
  DeleteConnectionInputSchema,
} from '../components'

export const xAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteConnectionHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection',
    describeRoute({
      operationId: 'DeleteConnection',
      description: 'The connection to be deleted.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteConnectionOutputSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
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
            'com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeleteConnectionInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
