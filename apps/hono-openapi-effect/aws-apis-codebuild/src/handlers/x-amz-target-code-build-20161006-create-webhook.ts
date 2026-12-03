import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  CreateWebhookOutputSchema,
  CreateWebhookInputSchema,
  OAuthProviderExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006CreateWebhookHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.CreateWebhook',
  describeRoute({
    operationId: 'CreateWebhook',
    description:
      '<p>For an existing CodeBuild build project that has its source code stored in a GitHub or Bitbucket repository, enables CodeBuild to start rebuilding the source code every time a code change is pushed to the repository.</p> <important> <p>If you enable webhooks for an CodeBuild project, and the project is used as a build step in CodePipeline, then two identical builds are created for each commit. One build is triggered through webhooks, and one through CodePipeline. Because billing is on a per-build basis, you are billed for both builds. Therefore, if you are using CodePipeline, we recommend that you disable webhooks in CodeBuild. In the CodeBuild console, clear the Webhook box. For more information, see step 5 in <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/change-project.html#change-project-console">Change a Build Project\'s Settings</a>.</p> </important>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateWebhookOutputSchema)),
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
        description: 'OAuthProviderException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OAuthProviderExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceAlreadyExistsExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeBuild_20161006.CreateWebhook'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateWebhookInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
