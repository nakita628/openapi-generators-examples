import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/json': { schema: resolver(RepositoryDoesNotExistExceptionSchema) },
        },
      },
      '481': {
        description: 'InvalidRepositoryNameException',
        content: { 'application/json': { schema: resolver(InvalidRepositoryNameExceptionSchema) } },
      },
      '482': {
        description: 'ResourceArnRequiredException',
        content: { 'application/json': { schema: resolver(ResourceArnRequiredExceptionSchema) } },
      },
      '483': {
        description: 'InvalidResourceArnException',
        content: { 'application/json': { schema: resolver(InvalidResourceArnExceptionSchema) } },
      },
      '484': {
        description: 'TagKeysListRequiredException',
        content: { 'application/json': { schema: resolver(TagKeysListRequiredExceptionSchema) } },
      },
      '485': {
        description: 'InvalidTagKeysListException',
        content: { 'application/json': { schema: resolver(InvalidTagKeysListExceptionSchema) } },
      },
      '486': {
        description: 'TooManyTagsException',
        content: { 'application/json': { schema: resolver(TooManyTagsExceptionSchema) } },
      },
      '487': {
        description: 'InvalidSystemTagUsageException',
        content: { 'application/json': { schema: resolver(InvalidSystemTagUsageExceptionSchema) } },
      },
      '488': {
        description: 'TagPolicyException',
        content: { 'application/json': { schema: resolver(TagPolicyExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodeCommit_20150413.UntagResource'),
    }),
  ),
  validator('json', UntagResourceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
