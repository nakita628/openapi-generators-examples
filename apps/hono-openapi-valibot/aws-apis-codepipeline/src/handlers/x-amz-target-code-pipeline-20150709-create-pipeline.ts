import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(CreatePipelineOutputSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'PipelineNameInUseException',
        content: { 'application/json': { schema: resolver(PipelineNameInUseExceptionSchema) } },
      },
      '482': {
        description: 'InvalidStageDeclarationException',
        content: {
          'application/json': { schema: resolver(InvalidStageDeclarationExceptionSchema) },
        },
      },
      '483': {
        description: 'InvalidActionDeclarationException',
        content: {
          'application/json': { schema: resolver(InvalidActionDeclarationExceptionSchema) },
        },
      },
      '484': {
        description: 'InvalidBlockerDeclarationException',
        content: {
          'application/json': { schema: resolver(InvalidBlockerDeclarationExceptionSchema) },
        },
      },
      '485': {
        description: 'InvalidStructureException',
        content: { 'application/json': { schema: resolver(InvalidStructureExceptionSchema) } },
      },
      '486': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '487': {
        description: 'TooManyTagsException',
        content: { 'application/json': { schema: resolver(TooManyTagsExceptionSchema) } },
      },
      '488': {
        description: 'InvalidTagsException',
        content: { 'application/json': { schema: resolver(InvalidTagsExceptionSchema) } },
      },
      '489': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodePipeline_20150709.CreatePipeline'),
    }),
  ),
  validator('json', CreatePipelineInputSchema),
  (c) => { throw new Error('Not implemented') },
)
