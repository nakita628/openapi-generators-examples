import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodeCommit_20150413.PutCommentReaction'),
    }),
  ),
  validator('json', PutCommentReactionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
