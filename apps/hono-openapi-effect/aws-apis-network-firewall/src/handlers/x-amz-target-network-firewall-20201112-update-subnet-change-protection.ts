import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidRequestExceptionSchema,
  InternalServerErrorSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  InvalidTokenExceptionSchema,
  ResourceOwnerCheckExceptionSchema,
  UpdateSubnetChangeProtectionResponseSchema,
  UpdateSubnetChangeProtectionRequestSchema,
} from '../components'

export const xAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtectionHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection',
  describeRoute({
    operationId: 'UpdateSubnetChangeProtection',
    description: '<p/>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateSubnetChangeProtectionResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ThrottlingException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ThrottlingExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTokenExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ResourceOwnerCheckException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceOwnerCheckExceptionSchema)),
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
        'x-amz-target': Schema.Literal('NetworkFirewall_20201112.UpdateSubnetChangeProtection'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateSubnetChangeProtectionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
