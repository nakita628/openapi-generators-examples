import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  InvalidInstanceIdSchema,
  InvalidNextTokenSchema,
  DescribeEffectiveInstanceAssociationsResultSchema,
  DescribeEffectiveInstanceAssociationsRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeEffectiveInstanceAssociationsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations',
  describeRoute({
    operationId: 'DescribeEffectiveInstanceAssociations',
    description: 'All associations for the managed node(s).',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DescribeEffectiveInstanceAssociationsResultSchema),
            ),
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
        description: 'InvalidInstanceId',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInstanceIdSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.DescribeEffectiveInstanceAssociations'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeEffectiveInstanceAssociationsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
