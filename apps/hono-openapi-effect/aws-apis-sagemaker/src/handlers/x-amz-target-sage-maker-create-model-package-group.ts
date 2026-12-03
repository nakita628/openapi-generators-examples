import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceLimitExceededSchema,
  CreateModelPackageGroupOutputSchema,
  CreateModelPackageGroupInputSchema,
} from '../components'

export const xAmzTargetSageMakerCreateModelPackageGroupHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateModelPackageGroup',
  describeRoute({
    operationId: 'CreateModelPackageGroup',
    description: 'Creates a model group. A model group contains a group of model versions.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateModelPackageGroupOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceLimitExceededSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.CreateModelPackageGroup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateModelPackageGroupInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
