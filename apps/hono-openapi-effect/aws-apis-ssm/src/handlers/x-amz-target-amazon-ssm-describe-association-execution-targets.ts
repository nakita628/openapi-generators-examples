import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  AssociationDoesNotExistSchema,
  InvalidNextTokenSchema,
  DescribeAssociationExecutionTargetsResultSchema,
  DescribeAssociationExecutionTargetsRequestSchema,
  AssociationExecutionDoesNotExistSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeAssociationExecutionTargetsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets',
  describeRoute({
    operationId: 'DescribeAssociationExecutionTargets',
    description: 'Views information about a specific execution of a specific association.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DescribeAssociationExecutionTargetsResultSchema),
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
        description: 'AssociationDoesNotExist',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AssociationDoesNotExistSchema)),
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
      '483': {
        description: 'AssociationExecutionDoesNotExist',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AssociationExecutionDoesNotExistSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.DescribeAssociationExecutionTargets'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeAssociationExecutionTargetsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
