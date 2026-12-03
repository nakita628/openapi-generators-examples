import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ValidationExceptionSchema,
  PipelineNotFoundExceptionSchema,
  StageNotFoundExceptionSchema,
  ActionNotFoundExceptionSchema,
  PutApprovalResultOutputSchema,
  PutApprovalResultInputSchema,
  InvalidApprovalTokenExceptionSchema,
  ApprovalAlreadyCompletedExceptionSchema,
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

export const xAmzTargetCodePipeline20150709PutApprovalResultHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.PutApprovalResult',
  describeRoute({
    operationId: 'PutApprovalResult',
    description:
      'Provides the response to a manual approval request to CodePipeline. Valid responses include Approved and Rejected.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PutApprovalResultOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidApprovalTokenException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidApprovalTokenExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ApprovalAlreadyCompletedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ApprovalAlreadyCompletedExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'PipelineNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PipelineNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'StageNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(StageNotFoundExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ActionNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ActionNotFoundExceptionSchema)),
          },
        },
      },
      '485': {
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
        'x-amz-target': Type.Literal('CodePipeline_20150709.PutApprovalResult'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(PutApprovalResultInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
