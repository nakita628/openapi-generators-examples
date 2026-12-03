import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  MetadataExceptionSchema,
  GetTableMetadataOutputSchema,
  GetTableMetadataInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaGetTableMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetTableMetadata',
  describeRoute({
    operationId: 'GetTableMetadata',
    description: 'Returns table metadata for the specified catalog, database, and table.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetTableMetadataOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'MetadataException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MetadataExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AmazonAthena.GetTableMetadata'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetTableMetadataInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
