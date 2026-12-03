import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  InvalidInstanceIdSchema,
  DuplicateInstanceIdSchema,
  InvalidParametersSchema,
  AssociationLimitExceededSchema,
  InvalidDocumentSchema,
  InvalidDocumentVersionSchema,
  UnsupportedPlatformTypeSchema,
  InvalidOutputLocationSchema,
  InvalidTargetSchema,
  InvalidScheduleSchema,
  InvalidTargetMapsSchema,
  CreateAssociationBatchResultSchema,
  CreateAssociationBatchRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmCreateAssociationBatchHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CreateAssociationBatch',
  describeRoute({
    operationId: 'CreateAssociationBatch',
    description:
      '<p>Associates the specified Amazon Web Services Systems Manager document (SSM document) with the specified managed nodes or targets.</p> <p>When you associate a document with one or more managed nodes using IDs or tags, Amazon Web Services Systems Manager Agent (SSM Agent) running on the managed node processes the document and configures the node as specified.</p> <p>If you associate a document with a managed node that already has an associated document, the system returns the AssociationAlreadyExists exception.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateAssociationBatchResultSchema)),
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
        description: 'InvalidDocumentVersion',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDocumentVersionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidInstanceId',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInstanceIdSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidParameters',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParametersSchema)),
          },
        },
      },
      '485': {
        description: 'DuplicateInstanceId',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DuplicateInstanceIdSchema)),
          },
        },
      },
      '486': {
        description: 'AssociationLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AssociationLimitExceededSchema)),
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
        description: 'InvalidOutputLocation',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidOutputLocationSchema)),
          },
        },
      },
      '489': {
        description: 'InvalidTarget',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidTargetSchema)) },
        },
      },
      '490': {
        description: 'InvalidSchedule',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidScheduleSchema)),
          },
        },
      },
      '491': {
        description: 'InvalidTargetMaps',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTargetMapsSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.CreateAssociationBatch'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateAssociationBatchRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
