import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  OpsItemLimitExceededExceptionSchema,
  OpsItemInvalidParameterExceptionSchema,
  CreateOpsItemResponseSchema,
  CreateOpsItemRequestSchema,
  OpsItemAlreadyExistsExceptionSchema,
  OpsItemAccessDeniedExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmCreateOpsItemHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CreateOpsItem',
  describeRoute({
    operationId: 'CreateOpsItem',
    description:
      '<p>Creates a new OpsItem. You must have permission in Identity and Access Management (IAM) to create a new OpsItem. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-setup.html">Set up OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <p>Operations engineers and IT professionals use Amazon Web Services Systems Manager OpsCenter to view, investigate, and remediate operational issues impacting the performance and health of their Amazon Web Services resources. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter.html">Amazon Web Services Systems Manager OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateOpsItemResponseSchema)),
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
        description: 'OpsItemAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpsItemAlreadyExistsExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'OpsItemLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpsItemLimitExceededExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'OpsItemInvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpsItemInvalidParameterExceptionSchema)),
          },
        },
      },
      '484': {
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
        'x-amz-target': Schema.Literal('AmazonSSM.CreateOpsItem'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateOpsItemRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
