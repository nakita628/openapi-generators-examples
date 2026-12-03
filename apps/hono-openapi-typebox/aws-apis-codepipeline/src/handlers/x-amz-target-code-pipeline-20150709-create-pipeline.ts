import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
          'application/json': { schema: resolver(toStandardSchemaV1(CreatePipelineOutputSchema)) },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
      '481': {
        description: 'PipelineNameInUseException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PipelineNameInUseExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidStageDeclarationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidStageDeclarationExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidActionDeclarationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidActionDeclarationExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidBlockerDeclarationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidBlockerDeclarationExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidStructureException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidStructureExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'TooManyTagsException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TooManyTagsExceptionSchema)) },
        },
      },
      '488': {
        description: 'InvalidTagsException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidTagsExceptionSchema)) },
        },
      },
      '489': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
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
        'x-amz-target': Type.Literal('CodePipeline_20150709.CreatePipeline'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreatePipelineInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
