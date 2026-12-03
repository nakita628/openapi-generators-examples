import { Elysia, t } from 'elysia'
import {
  InvalidRepositoryNameExceptionSchema,
  InvalidResourceArnExceptionSchema,
  InvalidSystemTagUsageExceptionSchema,
  InvalidTagKeysListExceptionSchema,
  RepositoryDoesNotExistExceptionSchema,
  ResourceArnSchema,
  ResourceArnRequiredExceptionSchema,
  TagKeySchema,
  TagKeysListSchema,
  TagKeysListRequiredExceptionSchema,
  TagPolicyExceptionSchema,
  TooManyTagsExceptionSchema,
  UntagResourceInputSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413UntagresourceModel } from './model'

export const xAmzTargetCodecommit20150413Untagresource = new Elysia()
  .model({
    InvalidRepositoryNameException: InvalidRepositoryNameExceptionSchema,
    InvalidResourceArnException: InvalidResourceArnExceptionSchema,
    InvalidSystemTagUsageException: InvalidSystemTagUsageExceptionSchema,
    InvalidTagKeysListException: InvalidTagKeysListExceptionSchema,
    RepositoryDoesNotExistException: RepositoryDoesNotExistExceptionSchema,
    ResourceArn: ResourceArnSchema,
    ResourceArnRequiredException: ResourceArnRequiredExceptionSchema,
    TagKey: TagKeySchema,
    TagKeysList: TagKeysListSchema,
    TagKeysListRequiredException: TagKeysListRequiredExceptionSchema,
    TagPolicyException: TagPolicyExceptionSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
    UntagResourceInput: UntagResourceInputSchema,
  })
  .post('/#X-Amz-Target=CodeCommit_20150413.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodecommit20150413UntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceInput',
    response: {
      200: t.Void(),
      480: 'RepositoryDoesNotExistException',
      481: 'InvalidRepositoryNameException',
      482: 'ResourceArnRequiredException',
      483: 'InvalidResourceArnException',
      484: 'TagKeysListRequiredException',
      485: 'InvalidTagKeysListException',
      486: 'TooManyTagsException',
      487: 'InvalidSystemTagUsageException',
      488: 'TagPolicyException',
    },
    detail: {
      tags: [],
      description:
        'Removes tags for a resource in AWS CodeCommit. For a list of valid resources in AWS CodeCommit, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/auth-and-access-control-iam-access-control-identity-based.html#arn-formats">CodeCommit Resources and Operations</a> in the <i>AWS CodeCommit User Guide</i>.',
      operationId: 'UntagResource',
    },
  })
