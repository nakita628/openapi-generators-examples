import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(UpdatePipelineOutputSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'InvalidStageDeclarationException',
        content: {
          'application/json': { schema: resolver(InvalidStageDeclarationExceptionSchema) },
        },
      },
      '482': {
        description: 'InvalidActionDeclarationException',
        content: {
          'application/json': { schema: resolver(InvalidActionDeclarationExceptionSchema) },
        },
      },
      '483': {
        description: 'InvalidBlockerDeclarationException',
        content: {
          'application/json': { schema: resolver(InvalidBlockerDeclarationExceptionSchema) },
        },
      },
      '484': {
        description: 'InvalidStructureException',
        content: { 'application/json': { schema: resolver(InvalidStructureExceptionSchema) } },
      },
      '485': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.UpdatePipeline'",
    }),
  ),
  validator('json', UpdatePipelineInputSchema),
  (c) => { throw new Error('Not implemented') },
)
