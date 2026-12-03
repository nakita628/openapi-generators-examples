import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  PipelineNotFoundExceptionSchema,
  PipelineDeletedExceptionSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  RemoveTagsOutputSchema,
  RemoveTagsInputSchema,
} from '../components'

export const xAmzTargetDataPipelineRemoveTagsHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.RemoveTags',
  describeRoute({
    operationId: 'RemoveTags',
    description: 'Removes existing tags from the specified pipeline.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RemoveTagsOutputSchema)),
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
        'x-amz-target': Schema.Literal('DataPipeline.RemoveTags'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(RemoveTagsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
