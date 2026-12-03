import { Elysia, t } from 'elysia'
import {
  CommentDeletedExceptionSchema,
  CommentDoesNotExistExceptionSchema,
  CommentIdSchema,
  CommentIdRequiredExceptionSchema,
  InvalidCommentIdExceptionSchema,
  InvalidReactionValueExceptionSchema,
  PutCommentReactionInputSchema,
  ReactionLimitExceededExceptionSchema,
  ReactionValueSchema,
  ReactionValueRequiredExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413PutcommentreactionModel } from './model'

export const xAmzTargetCodecommit20150413Putcommentreaction = new Elysia()
  .model({
    CommentDeletedException: CommentDeletedExceptionSchema,
    CommentDoesNotExistException: CommentDoesNotExistExceptionSchema,
    CommentId: CommentIdSchema,
    CommentIdRequiredException: CommentIdRequiredExceptionSchema,
    InvalidCommentIdException: InvalidCommentIdExceptionSchema,
    InvalidReactionValueException: InvalidReactionValueExceptionSchema,
    PutCommentReactionInput: PutCommentReactionInputSchema,
    ReactionLimitExceededException: ReactionLimitExceededExceptionSchema,
    ReactionValue: ReactionValueSchema,
    ReactionValueRequiredException: ReactionValueRequiredExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeCommit_20150413.PutCommentReaction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodecommit20150413PutcommentreactionModel.PutCommentReactionHeaders,
    body: 'PutCommentReactionInput',
    response: {
      200: t.Void(),
      480: 'CommentDoesNotExistException',
      481: 'CommentIdRequiredException',
      482: 'InvalidCommentIdException',
      483: 'InvalidReactionValueException',
      484: 'ReactionValueRequiredException',
      485: 'ReactionLimitExceededException',
      486: 'CommentDeletedException',
    },
    detail: {
      tags: [],
      description:
        'Adds or updates a reaction to a specified comment for the user whose identity is used to make the request. You can only add or update a reaction for yourself. You cannot add, modify, or delete a reaction for another user.',
      operationId: 'PutCommentReaction',
    },
  })
