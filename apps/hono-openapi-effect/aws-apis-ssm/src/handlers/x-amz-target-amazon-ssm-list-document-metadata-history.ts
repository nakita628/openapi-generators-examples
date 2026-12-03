import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  InvalidDocumentSchema,
  InvalidDocumentVersionSchema,
  InvalidNextTokenSchema,
  ListDocumentMetadataHistoryResponseSchema,
  ListDocumentMetadataHistoryRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmListDocumentMetadataHistoryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory',
  describeRoute({
    operationId: 'ListDocumentMetadataHistory',
    description:
      'Information about approval reviews for a version of a change template in Change Manager.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListDocumentMetadataHistoryResponseSchema)),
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
        description: 'InvalidNextToken',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.ListDocumentMetadataHistory'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListDocumentMetadataHistoryRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
