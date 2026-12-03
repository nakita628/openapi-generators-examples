import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DeleteGitHubAccountTokenOutputSchema,
  DeleteGitHubAccountTokenInputSchema,
  GitHubAccountTokenNameRequiredExceptionSchema,
  GitHubAccountTokenDoesNotExistExceptionSchema,
  InvalidGitHubAccountTokenNameExceptionSchema,
  ResourceValidationExceptionSchema,
  OperationNotSupportedExceptionSchema,
} from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(DeleteGitHubAccountTokenOutputSchema)),
          },
        },
      },
      '480': {
        description: 'GitHubAccountTokenNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(GitHubAccountTokenNameRequiredExceptionSchema),
            ),
          },
        },
      },
      '481': {
        description: 'GitHubAccountTokenDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(GitHubAccountTokenDoesNotExistExceptionSchema),
            ),
          },
        },
      },
      '482': {
        description: 'InvalidGitHubAccountTokenNameException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidGitHubAccountTokenNameExceptionSchema),
            ),
          },
        },
      },
      '483': {
        description: 'ResourceValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceValidationExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'OperationNotSupportedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationNotSupportedExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.DeleteGitHubAccountToken'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteGitHubAccountTokenInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
