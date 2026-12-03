import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputExceptionSchema,
  OAuthProviderExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DeleteWebhookOutputSchema,
  DeleteWebhookInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006DeleteWebhookHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.DeleteWebhook',
  describeRoute({
    operationId: 'DeleteWebhook',
    description:
      'For an existing CodeBuild build project that has its source code stored in a GitHub or Bitbucket repository, stops CodeBuild from rebuilding the source code every time a code change is pushed to the repository.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteWebhookOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidInputException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'OAuthProviderException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OAuthProviderExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeBuild_20161006.DeleteWebhook'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteWebhookInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
