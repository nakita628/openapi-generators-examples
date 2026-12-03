import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundSchema,
  DescribeArtifactResponseSchema,
  DescribeArtifactRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeArtifactHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeArtifact',
  describeRoute({
    operationId: 'DescribeArtifact',
    description: 'Describes an artifact.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeArtifactResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.DescribeArtifact'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeArtifactRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
