import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  PipelineNotFoundExceptionSchema,
  PipelineDeletedExceptionSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ValidatePipelineDefinitionOutputSchema,
  ValidatePipelineDefinitionInputSchema,
} from '../components'

export const xAmzTargetDataPipelineValidatePipelineDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.ValidatePipelineDefinition',
  describeRoute({
    operationId: 'ValidatePipelineDefinition',
    description:
      'Validates the specified pipeline definition to ensure that it is well formed and can be run without error.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ValidatePipelineDefinitionOutputSchema) },
        },
      },
      '480': {
        description: 'InternalServiceError',
        content: { 'application/json': { schema: resolver(InternalServiceErrorSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '482': {
        description: 'PipelineNotFoundException',
        content: { 'application/json': { schema: resolver(PipelineNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'PipelineDeletedException',
        content: { 'application/json': { schema: resolver(PipelineDeletedExceptionSchema) } },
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
      'x-amz-target': v.literal('DataPipeline.ValidatePipelineDefinition'),
    }),
  ),
  validator('json', ValidatePipelineDefinitionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
