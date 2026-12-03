import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodeCommit_20150413.PutCommentReaction'),
    }),
  ),
  validator('json', PutCommentReactionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
