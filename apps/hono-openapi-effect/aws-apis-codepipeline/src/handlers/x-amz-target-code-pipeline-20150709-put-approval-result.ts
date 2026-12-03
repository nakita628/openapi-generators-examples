import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ValidationExceptionSchema,
  PipelineNotFoundExceptionSchema,
  StageNotFoundExceptionSchema,
  ActionNotFoundExceptionSchema,
  PutApprovalResultOutputSchema,
  PutApprovalResultInputSchema,
  InvalidApprovalTokenExceptionSchema,
  ApprovalAlreadyCompletedExceptionSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709PutApprovalResultHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.PutApprovalResult',
  describeRoute({
    operationId: 'PutApprovalResult',
    description:
      'Provides the response to a manual approval request to CodePipeline. Valid responses include Approved and Rejected.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PutApprovalResultOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidApprovalTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidApprovalTokenExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ApprovalAlreadyCompletedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApprovalAlreadyCompletedExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'PipelineNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PipelineNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'StageNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StageNotFoundExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ActionNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ActionNotFoundExceptionSchema)),
          },
        },
      },
      '485': {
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
        'x-amz-target': Schema.Literal('CodePipeline_20150709.PutApprovalResult'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutApprovalResultInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
