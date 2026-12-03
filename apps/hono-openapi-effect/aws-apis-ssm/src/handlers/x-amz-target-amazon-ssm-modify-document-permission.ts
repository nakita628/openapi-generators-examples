import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  InvalidDocumentSchema,
  DocumentLimitExceededSchema,
  InvalidPermissionTypeSchema,
  ModifyDocumentPermissionResponseSchema,
  ModifyDocumentPermissionRequestSchema,
  DocumentPermissionLimitSchema,
} from '../components'

export const xAmzTargetAmazonSsmModifyDocumentPermissionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ModifyDocumentPermission',
  describeRoute({
    operationId: 'ModifyDocumentPermission',
    description:
      'Shares a Amazon Web Services Systems Manager document (SSM document)publicly or privately. If you share a document privately, you must specify the Amazon Web Services user IDs for those people who can use the document. If you share a document publicly, you must specify <i>All</i> as the account ID.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ModifyDocumentPermissionResponseSchema)),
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
        description: 'InvalidDocument',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDocumentSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidPermissionType',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidPermissionTypeSchema)),
          },
        },
      },
      '483': {
        description: 'DocumentPermissionLimit',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DocumentPermissionLimitSchema)),
          },
        },
      },
      '484': {
        description: 'DocumentLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DocumentLimitExceededSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.ModifyDocumentPermission'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ModifyDocumentPermissionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
