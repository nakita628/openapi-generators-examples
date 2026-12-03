import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PipelineNotFoundExceptionSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  DeletePipelineInputSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const xAmzTargetDataPipelineDeletePipelineHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.DeletePipeline',
  describeRoute({
    operationId: 'DeletePipeline',
    description:
      '<p>Deletes a pipeline, its pipeline definition, and its run history. AWS Data Pipeline attempts to cancel instances associated with the pipeline that are currently being processed by task runners.</p> <p>Deleting a pipeline cannot be undone. You cannot query or restore a deleted pipeline. To temporarily pause a pipeline instead of deleting it, call <a>SetStatus</a> with the status set to <code>PAUSE</code> on individual components. Components that are paused by <a>SetStatus</a> can be resumed.</p>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'PipelineNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PipelineNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InternalServiceError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServiceErrorSchema)) },
        },
      },
      '482': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-target': Type.Literal('DataPipeline.DeletePipeline'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(DeletePipelineInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
