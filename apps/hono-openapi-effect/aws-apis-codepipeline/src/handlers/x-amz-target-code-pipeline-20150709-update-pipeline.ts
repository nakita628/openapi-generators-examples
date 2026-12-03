import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ValidationExceptionSchema,
  LimitExceededExceptionSchema,
  InvalidStageDeclarationExceptionSchema,
  InvalidActionDeclarationExceptionSchema,
  InvalidBlockerDeclarationExceptionSchema,
  InvalidStructureExceptionSchema,
  UpdatePipelineOutputSchema,
  UpdatePipelineInputSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709UpdatePipelineHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.UpdatePipeline',
  describeRoute({
    operationId: 'UpdatePipeline',
    description:
      'Updates a specified pipeline with edits or changes to its structure. Use a JSON file with the pipeline structure and <code>UpdatePipeline</code> to provide the full structure of the pipeline. Updating the pipeline increases the version number of the pipeline by 1.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdatePipelineOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidStageDeclarationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidStageDeclarationExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidActionDeclarationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidActionDeclarationExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidBlockerDeclarationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidBlockerDeclarationExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidStructureException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidStructureExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodePipeline_20150709.UpdatePipeline'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdatePipelineInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
