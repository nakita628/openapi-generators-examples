import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BatchGetRecordResponseSchema,
  BatchGetRecordIdentifierSchema,
  ValidationErrorSchema,
  InternalFailureSchema,
  ServiceUnavailableSchema,
  AccessForbiddenSchema,
} from '../components'

export const batchGetRecordHandler = new Hono().post(
  '/BatchGetRecord',
  describeRoute({
    operationId: 'BatchGetRecord',
    description: 'Retrieves a batch of <code>Records</code> from a <code>FeatureGroup</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BatchGetRecordResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ValidationError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationErrorSchema)),
          },
        },
      },
      '481': {
        description: 'InternalFailure',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalFailureSchema)),
          },
        },
      },
      '482': {
        description: 'ServiceUnavailable',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableSchema)),
          },
        },
      },
      '483': {
        description: 'AccessForbidden',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessForbiddenSchema)),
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
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        Identifiers: Schema.Array(BatchGetRecordIdentifierSchema)
          .check(Schema.isMinLength(1), Schema.isMaxLength(10))
          .annotate({
            description:
              'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
          }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
