import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidContinuationTokenExceptionSchema,
  CommentDoesNotExistExceptionSchema,
  CommentIdRequiredExceptionSchema,
  InvalidCommentIdExceptionSchema,
  CommentDeletedExceptionSchema,
  InvalidMaxResultsExceptionSchema,
  GetCommentReactionsOutputSchema,
  GetCommentReactionsInputSchema,
  InvalidReactionUserArnExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413GetCommentReactionsHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetCommentReactions',
  describeRoute({
    operationId: 'GetCommentReactions',
    description:
      'Returns information about reactions to a specified comment ID. Reactions from users who have been deleted will not be included in the count.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetCommentReactionsOutputSchema) } },
      },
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
        description: 'InvalidReactionUserArnException',
        content: {
          'application/json': { schema: resolver(InvalidReactionUserArnExceptionSchema) },
        },
      },
      '484': {
        description: 'InvalidMaxResultsException',
        content: { 'application/json': { schema: resolver(InvalidMaxResultsExceptionSchema) } },
      },
      '485': {
        description: 'InvalidContinuationTokenException',
        content: {
          'application/json': { schema: resolver(InvalidContinuationTokenExceptionSchema) },
        },
      },
      '486': {
        description: 'CommentDeletedException',
        content: { 'application/json': { schema: resolver(CommentDeletedExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
      'x-amz-target': v.literal('CodeCommit_20150413.GetCommentReactions'),
    }),
  ),
  validator('json', GetCommentReactionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
