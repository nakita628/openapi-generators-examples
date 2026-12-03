import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  InvalidInstanceIdSchema,
  DuplicateInstanceIdSchema,
  InvalidParametersSchema,
  InvalidDocumentSchema,
  InvalidDocumentVersionSchema,
  UnsupportedPlatformTypeSchema,
  MaxDocumentSizeExceededSchema,
  SendCommandResultSchema,
  SendCommandRequestSchema,
  InvalidOutputFolderSchema,
  InvalidRoleSchema,
  InvalidNotificationConfigSchema,
} from '../components'

export const xAmzTargetAmazonSsmSendCommandHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.SendCommand',
  describeRoute({
    operationId: 'SendCommand',
    description: 'Runs commands on one or more managed nodes.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SendCommandResultSchema)),
          },
        },
      },
      '480': {
        description: 'DuplicateInstanceId',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DuplicateInstanceIdSchema)),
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
        description: 'InvalidInstanceId',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInstanceIdSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidDocument',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDocumentSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidDocumentVersion',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDocumentVersionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidOutputFolder',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidOutputFolderSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidParameters',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParametersSchema)),
          },
        },
      },
      '487': {
        description: 'UnsupportedPlatformType',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedPlatformTypeSchema)),
          },
        },
      },
      '488': {
        description: 'MaxDocumentSizeExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MaxDocumentSizeExceededSchema)),
          },
        },
      },
      '489': {
        description: 'InvalidRole',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidRoleSchema)) },
        },
      },
      '490': {
        description: 'InvalidNotificationConfig',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNotificationConfigSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.SendCommand'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(SendCommandRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
