import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AcknowledgeJobOutputSchema,
  AcknowledgeJobInputSchema,
  ValidationExceptionSchema,
  InvalidNonceExceptionSchema,
  JobNotFoundExceptionSchema,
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

export const xAmzTargetCodePipeline20150709AcknowledgeJobHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.AcknowledgeJob',
  describeRoute({
    operationId: 'AcknowledgeJob',
    description:
      'Returns information about a specified job and whether that job has been received by the job worker. Used for custom actions only.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AcknowledgeJobOutputSchema)) },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
      '481': {
        description: 'InvalidNonceException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidNonceExceptionSchema)) },
        },
      },
      '482': {
        description: 'JobNotFoundException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(JobNotFoundExceptionSchema)) },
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
        'x-amz-target': Type.Literal('CodePipeline_20150709.AcknowledgeJob'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(AcknowledgeJobInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
