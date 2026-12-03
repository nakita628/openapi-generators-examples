import { Elysia } from 'elysia'
import {
  ArnSchema,
  CallerReactionsSchema,
  ClientRequestTokenSchema,
  CommentSchema,
  CommentDeletedExceptionSchema,
  CommentDoesNotExistExceptionSchema,
  CommentIdSchema,
  CommentIdRequiredExceptionSchema,
  ContentSchema,
  CountSchema,
  CreationDateSchema,
  DeleteCommentContentInputSchema,
  DeleteCommentContentOutputSchema,
  InvalidCommentIdExceptionSchema,
  IsCommentDeletedSchema,
  LastModifiedDateSchema,
  ReactionCountsMapSchema,
  ReactionValueSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413DeletecommentcontentModel } from './model'

export const xAmzTargetCodecommit20150413Deletecommentcontent = new Elysia()
  .model({
    Arn: ArnSchema,
    CallerReactions: CallerReactionsSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    Comment: CommentSchema,
    CommentDeletedException: CommentDeletedExceptionSchema,
    CommentDoesNotExistException: CommentDoesNotExistExceptionSchema,
    CommentId: CommentIdSchema,
    CommentIdRequiredException: CommentIdRequiredExceptionSchema,
    Content: ContentSchema,
    Count: CountSchema,
    CreationDate: CreationDateSchema,
    DeleteCommentContentInput: DeleteCommentContentInputSchema,
    DeleteCommentContentOutput: DeleteCommentContentOutputSchema,
    InvalidCommentIdException: InvalidCommentIdExceptionSchema,
    IsCommentDeleted: IsCommentDeletedSchema,
    LastModifiedDate: LastModifiedDateSchema,
    ReactionCountsMap: ReactionCountsMapSchema,
    ReactionValue: ReactionValueSchema,
  })
  .post('/#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodecommit20150413DeletecommentcontentModel.DeleteCommentContentHeaders,
    body: 'DeleteCommentContentInput',
    response: {
      200: 'DeleteCommentContentOutput',
      480: 'CommentDoesNotExistException',
      481: 'CommentIdRequiredException',
      482: 'InvalidCommentIdException',
      483: 'CommentDeletedException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the content of a comment made on a change, file, or commit in a repository.',
      operationId: 'DeleteCommentContent',
    },
  })
