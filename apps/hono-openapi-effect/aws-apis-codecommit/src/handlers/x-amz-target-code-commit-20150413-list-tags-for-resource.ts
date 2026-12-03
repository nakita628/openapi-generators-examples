import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidRepositoryNameExceptionSchema,
  RepositoryDoesNotExistExceptionSchema,
  ListTagsForResourceOutputSchema,
  ListTagsForResourceInputSchema,
  ResourceArnRequiredExceptionSchema,
  InvalidResourceArnExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.ListTagsForResource',
  describeRoute({
    operationId: 'ListTagsForResource',
    description:
      'Gets information about AWS tags for a specified Amazon Resource Name (ARN) in AWS CodeCommit. For a list of valid resources in AWS CodeCommit, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/auth-and-access-control-iam-access-control-identity-based.html#arn-formats">CodeCommit Resources and Operations</a> in the<i> AWS CodeCommit User Guide</i>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListTagsForResourceOutputSchema)),
          },
        },
      },
      '480': {
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RepositoryDoesNotExistExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidRepositoryNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRepositoryNameExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceArnRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceArnRequiredExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidResourceArnException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceArnExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeCommit_20150413.ListTagsForResource'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListTagsForResourceInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
