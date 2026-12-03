import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterExceptionSchema,
  InternalErrorExceptionSchema,
  CreationLimitExceededExceptionSchema,
  DuplicateRecordExceptionSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  CreateBudgetActionResponseSchema,
  CreateBudgetActionRequestSchema,
  NotFoundExceptionSchema,
} from '../components'

export const xAmzTargetAwsBudgetServiceGatewayCreateBudgetActionHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction',
  describeRoute({
    operationId: 'CreateBudgetAction',
    description: ' Creates a budget action. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateBudgetActionResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InternalErrorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'CreationLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreationLimitExceededExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'DuplicateRecordException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DuplicateRecordExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'NotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ThrottlingException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ThrottlingExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSBudgetServiceGateway.CreateBudgetAction'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateBudgetActionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
