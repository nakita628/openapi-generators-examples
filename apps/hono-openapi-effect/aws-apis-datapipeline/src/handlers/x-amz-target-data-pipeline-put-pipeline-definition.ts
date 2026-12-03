import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  PipelineNotFoundExceptionSchema,
  PipelineDeletedExceptionSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  PutPipelineDefinitionOutputSchema,
  PutPipelineDefinitionInputSchema,
} from '../components'

export const xAmzTargetDataPipelinePutPipelineDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.PutPipelineDefinition',
  describeRoute({
    operationId: 'PutPipelineDefinition',
    description:
      '<p>Adds tasks, schedules, and preconditions to the specified pipeline. You can use <code>PutPipelineDefinition</code> to populate a new pipeline.</p> <p> <code>PutPipelineDefinition</code> also validates the configuration as it adds it to the pipeline. Changes to the pipeline are saved unless one of the following three validation errors exists in the pipeline. </p> <ol> <li>An object is missing a name or identifier field.</li> <li>A string or reference field is empty.</li> <li>The number of objects in the pipeline exceeds the maximum allowed objects.</li> <li>The pipeline is in a FINISHED state.</li> </ol> <p> Pipeline object definitions are passed to the <code>PutPipelineDefinition</code> action and returned by the <a>GetPipelineDefinition</a> action. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PutPipelineDefinitionOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServiceError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServiceErrorSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'PipelineNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PipelineNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'PipelineDeletedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PipelineDeletedExceptionSchema)),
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
        'x-amz-target': Schema.Literal('DataPipeline.PutPipelineDefinition'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutPipelineDefinitionInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
