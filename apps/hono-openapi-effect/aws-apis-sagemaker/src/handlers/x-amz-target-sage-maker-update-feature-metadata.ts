import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ResourceNotFoundSchema, UpdateFeatureMetadataRequestSchema } from '../components'

export const xAmzTargetSageMakerUpdateFeatureMetadataHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateFeatureMetadata',
  describeRoute({
    operationId: 'UpdateFeatureMetadata',
    description: 'Updates the description and parameters of the feature group.',
    responses: {
      '200': { description: 'Success' },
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
        'x-amz-target': Schema.Literal('SageMaker.UpdateFeatureMetadata'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateFeatureMetadataRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
