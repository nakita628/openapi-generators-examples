import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteRegistryPolicyResponseSchema)),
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
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'RegistryPolicyNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RegistryPolicyNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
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
            'AmazonEC2ContainerRegistry_V20150921.DeleteRegistryPolicy',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeleteRegistryPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
