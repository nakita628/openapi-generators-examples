import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  OpsItemNotFoundExceptionSchema,
  OpsItemLimitExceededExceptionSchema,
  OpsItemInvalidParameterExceptionSchema,
  OpsItemAlreadyExistsExceptionSchema,
  OpsItemAccessDeniedExceptionSchema,
  UpdateOpsItemResponseSchema,
  UpdateOpsItemRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmUpdateOpsItemHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateOpsItem',
  describeRoute({
    operationId: 'UpdateOpsItem',
    description:
      '<p>Edit or change an OpsItem. You must have permission in Identity and Access Management (IAM) to update an OpsItem. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-setup.html">Set up OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <p>Operations engineers and IT professionals use Amazon Web Services Systems Manager OpsCenter to view, investigate, and remediate operational issues impacting the performance and health of their Amazon Web Services resources. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter.html">OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateOpsItemResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '481': {
        description: 'OpsItemNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpsItemNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'OpsItemAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpsItemAlreadyExistsExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'OpsItemLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpsItemLimitExceededExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'OpsItemInvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpsItemInvalidParameterExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'OpsItemAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpsItemAccessDeniedExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.UpdateOpsItem'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateOpsItemRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
