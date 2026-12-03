import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BatchDescribeModelPackageOutputSchema,
  BatchDescribeModelPackageInputSchema,
} from '../components'

export const xAmzTargetSageMakerBatchDescribeModelPackageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.BatchDescribeModelPackage',
  describeRoute({
    operationId: 'BatchDescribeModelPackage',
    description: 'This action batch describes a list of versioned model packages',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BatchDescribeModelPackageOutputSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.BatchDescribeModelPackage'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(BatchDescribeModelPackageInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
