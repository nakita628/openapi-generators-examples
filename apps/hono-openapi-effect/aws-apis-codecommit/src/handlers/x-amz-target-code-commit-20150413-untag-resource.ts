import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidRepositoryNameExceptionSchema,
  RepositoryDoesNotExistExceptionSchema,
  TooManyTagsExceptionSchema,
  InvalidSystemTagUsageExceptionSchema,
  TagPolicyExceptionSchema,
  ResourceArnRequiredExceptionSchema,
  InvalidResourceArnExceptionSchema,
  UntagResourceInputSchema,
  TagKeysListRequiredExceptionSchema,
  InvalidTagKeysListExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UntagResource',
  describeRoute({
    operationId: 'UntagResource',
    description:
      'Removes tags for a resource in AWS CodeCommit. For a list of valid resources in AWS CodeCommit, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/auth-and-access-control-iam-access-control-identity-based.html#arn-formats">CodeCommit Resources and Operations</a> in the <i>AWS CodeCommit User Guide</i>.',
    responses: {
      '200': { description: 'Success' },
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
      '484': {
        description: 'TagKeysListRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TagKeysListRequiredExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidTagKeysListException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTagKeysListExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'TooManyTagsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TooManyTagsExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'InvalidSystemTagUsageException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidSystemTagUsageExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'TagPolicyException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TagPolicyExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeCommit_20150413.UntagResource'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UntagResourceInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
