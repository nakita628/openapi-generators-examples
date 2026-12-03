import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceLimitExceededSchema,
  ResourceInUseSchema,
  CreateModelQualityJobDefinitionResponseSchema,
  CreateModelQualityJobDefinitionRequestSchema,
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

export const xAmzTargetSageMakerCreateModelQualityJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition',
  describeRoute({
    operationId: 'CreateModelQualityJobDefinition',
    description:
      'Creates a definition for a job that monitors model quality and drift. For information about model monitor, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html">Amazon SageMaker Model Monitor</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateModelQualityJobDefinitionResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceLimitExceeded',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ResourceLimitExceededSchema)) },
        },
      },
      '481': {
        description: 'ResourceInUse',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ResourceInUseSchema)) },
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
        'x-amz-target': Type.Literal('SageMaker.CreateModelQualityJobDefinition'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateModelQualityJobDefinitionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
