import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  DescribeActivationsResultSchema,
  DescribeActivationsRequestSchema,
  InvalidFilterSchema,
  InvalidNextTokenSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeActivationsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeActivations',
  describeRoute({
    operationId: 'DescribeActivations',
    description:
      'Describes details about the activation, such as the date and time the activation was created, its expiration date, the Identity and Access Management (IAM) role assigned to the managed nodes in the activation, and the number of nodes registered by using this activation.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeActivationsResultSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidFilter',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidFilterSchema)) },
        },
      },
      '481': {
        description: 'InvalidNextToken',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenSchema)),
          },
        },
      },
      '482': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.DescribeActivations'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeActivationsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
