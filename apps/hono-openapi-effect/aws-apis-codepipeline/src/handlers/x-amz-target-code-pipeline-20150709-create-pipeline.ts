import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ValidationExceptionSchema,
  LimitExceededExceptionSchema,
  TooManyTagsExceptionSchema,
  InvalidTagsExceptionSchema,
  ConcurrentModificationExceptionSchema,
  CreatePipelineOutputSchema,
  CreatePipelineInputSchema,
  PipelineNameInUseExceptionSchema,
  InvalidStageDeclarationExceptionSchema,
  InvalidActionDeclarationExceptionSchema,
  InvalidBlockerDeclarationExceptionSchema,
  InvalidStructureExceptionSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709CreatePipelineHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.CreatePipeline',
  describeRoute({
    operationId: 'CreatePipeline',
    description:
      '<p>Creates a pipeline.</p> <note> <p>In the pipeline structure, you must include either <code>artifactStore</code> or <code>artifactStores</code> in your pipeline, but you cannot use both. If you create a cross-region action in your pipeline, you must use <code>artifactStores</code>.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreatePipelineOutputSchema)),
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
        description: 'PipelineNameInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PipelineNameInUseExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidStageDeclarationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidStageDeclarationExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidActionDeclarationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidActionDeclarationExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidBlockerDeclarationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidBlockerDeclarationExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidStructureException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidStructureExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'TooManyTagsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TooManyTagsExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidTagsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTagsExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodePipeline_20150709.CreatePipeline'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreatePipelineInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
