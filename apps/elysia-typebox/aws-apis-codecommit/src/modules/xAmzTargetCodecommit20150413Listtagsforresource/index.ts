import { Elysia } from 'elysia'
import {
  InvalidRepositoryNameExceptionSchema,
  InvalidResourceArnExceptionSchema,
  ListTagsForResourceInputSchema,
  ListTagsForResourceOutputSchema,
  NextTokenSchema,
  RepositoryDoesNotExistExceptionSchema,
  ResourceArnSchema,
  ResourceArnRequiredExceptionSchema,
  TagValueSchema,
  TagsMapSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413ListtagsforresourceModel } from './model'

export const xAmzTargetCodecommit20150413Listtagsforresource = new Elysia()
  .model({
    InvalidRepositoryNameException: InvalidRepositoryNameExceptionSchema,
    InvalidResourceArnException: InvalidResourceArnExceptionSchema,
    ListTagsForResourceInput: ListTagsForResourceInputSchema,
    ListTagsForResourceOutput: ListTagsForResourceOutputSchema,
    NextToken: NextTokenSchema,
    RepositoryDoesNotExistException: RepositoryDoesNotExistExceptionSchema,
    ResourceArn: ResourceArnSchema,
    ResourceArnRequiredException: ResourceArnRequiredExceptionSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
  })
  .post('/#X-Amz-Target=CodeCommit_20150413.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodecommit20150413ListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceInput',
    response: {
      200: 'ListTagsForResourceOutput',
      480: 'RepositoryDoesNotExistException',
      481: 'InvalidRepositoryNameException',
      482: 'ResourceArnRequiredException',
      483: 'InvalidResourceArnException',
    },
    detail: {
      tags: [],
      description:
        'Gets information about AWS tags for a specified Amazon Resource Name (ARN) in AWS CodeCommit. For a list of valid resources in AWS CodeCommit, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/auth-and-access-control-iam-access-control-identity-based.html#arn-formats">CodeCommit Resources and Operations</a> in the<i> AWS CodeCommit User Guide</i>.',
      operationId: 'ListTagsForResource',
    },
  })
