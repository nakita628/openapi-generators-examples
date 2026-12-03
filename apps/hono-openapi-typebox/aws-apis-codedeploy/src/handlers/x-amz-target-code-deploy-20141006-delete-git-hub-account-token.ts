import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DeleteGitHubAccountTokenOutputSchema,
  DeleteGitHubAccountTokenInputSchema,
  GitHubAccountTokenNameRequiredExceptionSchema,
  GitHubAccountTokenDoesNotExistExceptionSchema,
  InvalidGitHubAccountTokenNameExceptionSchema,
  ResourceValidationExceptionSchema,
  OperationNotSupportedExceptionSchema,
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

export const xAmzTargetCodeDeploy20141006DeleteGitHubAccountTokenHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.DeleteGitHubAccountToken',
  describeRoute({
    operationId: 'DeleteGitHubAccountToken',
    description: 'Deletes a GitHub account connection.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeleteGitHubAccountTokenOutputSchema)),
          },
        },
      },
      '480': {
        description: 'GitHubAccountTokenNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GitHubAccountTokenNameRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'GitHubAccountTokenDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GitHubAccountTokenDoesNotExistExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidGitHubAccountTokenNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidGitHubAccountTokenNameExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ResourceValidationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceValidationExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'OperationNotSupportedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OperationNotSupportedExceptionSchema)),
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
        'x-amz-target': Type.Literal('CodeDeploy_20141006.DeleteGitHubAccountToken'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(DeleteGitHubAccountTokenInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
