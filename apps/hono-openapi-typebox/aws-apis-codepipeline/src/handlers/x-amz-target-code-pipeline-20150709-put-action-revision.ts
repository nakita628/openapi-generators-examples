import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ValidationExceptionSchema,
  PipelineNotFoundExceptionSchema,
  StageNotFoundExceptionSchema,
  PutActionRevisionOutputSchema,
  PutActionRevisionInputSchema,
  ActionNotFoundExceptionSchema,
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
            schema: resolver(toStandardSchemaV1(PutActionRevisionOutputSchema)),
          },
        },
      },
      '480': {
        description: 'PipelineNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PipelineNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'StageNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(StageNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ActionNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ActionNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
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
        'x-amz-target': Type.Literal('CodePipeline_20150709.PutActionRevision'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(PutActionRevisionInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
