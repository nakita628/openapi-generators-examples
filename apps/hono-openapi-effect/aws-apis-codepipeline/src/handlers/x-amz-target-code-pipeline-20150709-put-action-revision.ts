import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ValidationExceptionSchema,
  PipelineNotFoundExceptionSchema,
  StageNotFoundExceptionSchema,
  PutActionRevisionOutputSchema,
  PutActionRevisionInputSchema,
  ActionNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709PutActionRevisionHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.PutActionRevision',
  describeRoute({
    operationId: 'PutActionRevision',
    description: 'Provides information to CodePipeline about new revisions to a source.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PutActionRevisionOutputSchema)),
          },
        },
      },
      '480': {
        description: 'PipelineNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PipelineNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'StageNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StageNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ActionNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ActionNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodePipeline_20150709.PutActionRevision'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutActionRevisionInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
