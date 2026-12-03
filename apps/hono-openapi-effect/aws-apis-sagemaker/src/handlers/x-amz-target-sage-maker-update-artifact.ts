import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundSchema,
  ConflictExceptionSchema,
  UpdateArtifactResponseSchema,
  UpdateArtifactRequestSchema,
} from '../components'

export const xAmzTargetSageMakerUpdateArtifactHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateArtifact',
  describeRoute({
    operationId: 'UpdateArtifact',
    description: 'Updates an artifact.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateArtifactResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ConflictException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConflictExceptionSchema)),
          },
        },
      },
      '481': {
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
        'x-amz-target': Schema.Literal('SageMaker.UpdateArtifact'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateArtifactRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
