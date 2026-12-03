import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ConcurrentModificationExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  InvalidAccountStatusExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  InvalidRoleExceptionSchema,
  CreateStackResultSchema,
  CreateStackRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceCreateStackHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.CreateStack',
  describeRoute({
    operationId: 'CreateStack',
    description:
      'Creates a stack to start streaming applications to users. A stack consists of an associated fleet, user access policies, and storage configurations. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateStackResultSchema)),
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
        description: 'InvalidAccountStatusException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidAccountStatusExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceAlreadyExistsExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidRoleException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRoleExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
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
        'x-amz-target': Schema.Literal('PhotonAdminProxyService.CreateStack'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateStackRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
