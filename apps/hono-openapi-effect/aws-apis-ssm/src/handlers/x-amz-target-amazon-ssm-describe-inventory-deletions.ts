import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  InvalidNextTokenSchema,
  DescribeInventoryDeletionsResultSchema,
  DescribeInventoryDeletionsRequestSchema,
  InvalidDeletionIdExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeInventoryDeletionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions',
  describeRoute({
    operationId: 'DescribeInventoryDeletions',
    description: 'Describes a specific delete inventory operation.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeInventoryDeletionsResultSchema)),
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
        description: 'InvalidDeletionIdException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDeletionIdExceptionSchema)),
          },
        },
      },
      '482': {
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
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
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
        'x-amz-target': Schema.Literal('AmazonSSM.DescribeInventoryDeletions'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeInventoryDeletionsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
