import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CommentDoesNotExistExceptionSchema,
  CommentIdRequiredExceptionSchema,
  InvalidCommentIdExceptionSchema,
  CommentDeletedExceptionSchema,
  PutCommentReactionInputSchema,
  InvalidReactionValueExceptionSchema,
  ReactionValueRequiredExceptionSchema,
  ReactionLimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413PutCommentReactionHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.PutCommentReaction',
  describeRoute({
    operationId: 'PutCommentReaction',
    description:
      'Adds or updates a reaction to a specified comment for the user whose identity is used to make the request. You can only add or update a reaction for yourself. You cannot add, modify, or delete a reaction for another user.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'CommentDoesNotExistException',
        content: { 'application/json': { schema: resolver(CommentDoesNotExistExceptionSchema) } },
      },
      '481': {
        description: 'CommentIdRequiredException',
        content: { 'application/json': { schema: resolver(CommentIdRequiredExceptionSchema) } },
      },
      '482': {
        description: 'InvalidCommentIdException',
        content: { 'application/json': { schema: resolver(InvalidCommentIdExceptionSchema) } },
      },
      '483': {
        description: 'InvalidReactionValueException',
        content: { 'application/json': { schema: resolver(InvalidReactionValueExceptionSchema) } },
      },
      '484': {
        description: 'ReactionValueRequiredException',
        content: { 'application/json': { schema: resolver(ReactionValueRequiredExceptionSchema) } },
      },
      '485': {
        description: 'ReactionLimitExceededException',
        content: { 'application/json': { schema: resolver(ReactionLimitExceededExceptionSchema) } },
      },
      '486': {
        description: 'CommentDeletedException',
        content: { 'application/json': { schema: resolver(CommentDeletedExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeCommit_20150413.PutCommentReaction'",
    }),
  ),
  validator('json', PutCommentReactionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
