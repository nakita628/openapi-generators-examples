import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundSchema,
  DeleteArtifactResponseSchema,
  DeleteArtifactRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDeleteArtifactHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteArtifact',
  describeRoute({
    operationId: 'DeleteArtifact',
    description:
      'Deletes an artifact. Either <code>ArtifactArn</code> or <code>Source</code> must be specified.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteArtifactResponseSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.DeleteArtifact'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteArtifactRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
