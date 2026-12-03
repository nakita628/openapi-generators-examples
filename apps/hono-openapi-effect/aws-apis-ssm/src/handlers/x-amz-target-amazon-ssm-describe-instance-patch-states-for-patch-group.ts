import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  InvalidFilterSchema,
  InvalidNextTokenSchema,
  DescribeInstancePatchStatesForPatchGroupResultSchema,
  DescribeInstancePatchStatesForPatchGroupRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeInstancePatchStatesForPatchGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup',
  describeRoute({
    operationId: 'DescribeInstancePatchStatesForPatchGroup',
    description:
      'Retrieves the high-level patch state for the managed nodes in the specified patch group.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DescribeInstancePatchStatesForPatchGroupResultSchema),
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
        description: 'InvalidFilter',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidFilterSchema)) },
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
        'x-amz-target': Schema.Literal('AmazonSSM.DescribeInstancePatchStatesForPatchGroup'),
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(DescribeInstancePatchStatesForPatchGroupRequestSchema),
  ),
  (c) => { throw new Error('Not implemented') },
)
