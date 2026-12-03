import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundExceptionSchema,
  ResourceUnavailableExceptionSchema,
  UpdateHostOutputSchema,
  UpdateHostInputSchema,
  ConflictExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../components'

export const xAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UpdateHostHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost',
    describeRoute({
      operationId: 'UpdateHost',
      description: 'Updates a specified host with the provided configurations.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateHostOutputSchema)),
            },
          },
        },
        '480': {
          description: 'ConflictException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictExceptionSchema)),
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
        '483': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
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
            'com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateHostInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
