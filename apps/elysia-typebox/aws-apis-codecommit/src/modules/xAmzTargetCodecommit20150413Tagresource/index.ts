import { Elysia, t } from 'elysia'
import {
  InvalidRepositoryNameExceptionSchema,
  InvalidResourceArnExceptionSchema,
  InvalidSystemTagUsageExceptionSchema,
  InvalidTagsMapExceptionSchema,
  RepositoryDoesNotExistExceptionSchema,
  ResourceArnSchema,
  ResourceArnRequiredExceptionSchema,
  TagPolicyExceptionSchema,
  TagResourceInputSchema,
  TagValueSchema,
  TagsMapSchema,
  TagsMapRequiredExceptionSchema,
  TooManyTagsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413TagresourceModel } from './model'

export const xAmzTargetCodecommit20150413Tagresource = new Elysia()
  .model({
    InvalidRepositoryNameException: InvalidRepositoryNameExceptionSchema,
    InvalidResourceArnException: InvalidResourceArnExceptionSchema,
    InvalidSystemTagUsageException: InvalidSystemTagUsageExceptionSchema,
    InvalidTagsMapException: InvalidTagsMapExceptionSchema,
    RepositoryDoesNotExistException: RepositoryDoesNotExistExceptionSchema,
    ResourceArn: ResourceArnSchema,
    ResourceArnRequiredException: ResourceArnRequiredExceptionSchema,
    TagPolicyException: TagPolicyExceptionSchema,
    TagResourceInput: TagResourceInputSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
    TagsMapRequiredException: TagsMapRequiredExceptionSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeCommit_20150413.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodecommit20150413TagresourceModel.TagResourceHeaders,
    body: 'TagResourceInput',
    response: {
      200: t.Void(),
      480: 'RepositoryDoesNotExistException',
      481: 'InvalidRepositoryNameException',
      482: 'ResourceArnRequiredException',
      483: 'InvalidResourceArnException',
      484: 'TagsMapRequiredException',
      485: 'InvalidTagsMapException',
      486: 'TooManyTagsException',
      487: 'InvalidSystemTagUsageException',
      488: 'TagPolicyException',
    },
    detail: {
      tags: [],
      description:
        'Adds or updates tags for a resource in AWS CodeCommit. For a list of valid resources in AWS CodeCommit, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/auth-and-access-control-iam-access-control-identity-based.html#arn-formats">CodeCommit Resources and Operations</a> in the <i>AWS CodeCommit User Guide</i>.',
      operationId: 'TagResource',
    },
  })
