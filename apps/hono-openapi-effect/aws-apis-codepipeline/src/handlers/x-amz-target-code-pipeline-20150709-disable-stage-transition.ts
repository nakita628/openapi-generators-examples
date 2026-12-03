import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ValidationExceptionSchema,
  DisableStageTransitionInputSchema,
  PipelineNotFoundExceptionSchema,
  StageNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709DisableStageTransitionHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.DisableStageTransition',
  describeRoute({
    operationId: 'DisableStageTransition',
    description:
      'Prevents artifacts in a pipeline from transitioning to the next stage in the pipeline.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'PipelineNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PipelineNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'StageNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StageNotFoundExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodePipeline_20150709.DisableStageTransition'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DisableStageTransitionInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
