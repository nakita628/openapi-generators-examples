import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceValidationExceptionSchema,
  OperationNotSupportedExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListGitHubAccountTokenNamesOutputSchema,
  ListGitHubAccountTokenNamesInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006ListGitHubAccountTokenNamesHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListGitHubAccountTokenNames',
  describeRoute({
    operationId: 'ListGitHubAccountTokenNames',
    description: 'Lists the names of stored connections to GitHub accounts.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListGitHubAccountTokenNamesOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidNextTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceValidationExceptionSchema)),
          },
        },
      },
      '482': {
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
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.ListGitHubAccountTokenNames'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListGitHubAccountTokenNamesInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
