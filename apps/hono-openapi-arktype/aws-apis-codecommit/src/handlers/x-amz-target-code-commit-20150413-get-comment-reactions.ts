import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'CodeCommit_20150413.GetCommentReactions'",
    }),
  ),
  validator('json', GetCommentReactionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
