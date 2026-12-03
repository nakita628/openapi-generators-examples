import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceLimitExceededSchema,
  ResourceInUseSchema,
  CreateSpaceResponseSchema,
  CreateSpaceRequestSchema,
} from '../components'

export const xAmzTargetSageMakerCreateSpaceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateSpace',
  describeRoute({
    operationId: 'CreateSpace',
    description: 'Creates a space used for real time collaboration in a Domain.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateSpaceResponseSchema)),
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
      '481': {
        description: 'ResourceInUse',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ResourceInUseSchema)) },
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
        'x-amz-target': Schema.Literal('SageMaker.CreateSpace'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateSpaceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
