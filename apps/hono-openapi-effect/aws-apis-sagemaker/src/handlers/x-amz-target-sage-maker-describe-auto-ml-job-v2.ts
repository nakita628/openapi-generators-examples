import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundSchema,
  DescribeAutoMLJobV2ResponseSchema,
  DescribeAutoMLJobV2RequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeAutoMlJobV2Handler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeAutoMLJobV2',
  describeRoute({
    operationId: 'DescribeAutoMLJobV2',
    description:
      '<p>Returns information about an Amazon SageMaker AutoML V2 job.</p> <note> <p>This API action is callable through SageMaker Canvas only. Calling it directly from the CLI or an SDK results in an error.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeAutoMLJobV2ResponseSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.DescribeAutoMLJobV2'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeAutoMLJobV2RequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
