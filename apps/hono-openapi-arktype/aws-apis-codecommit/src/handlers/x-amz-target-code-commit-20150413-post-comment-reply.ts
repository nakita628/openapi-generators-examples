import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClientRequestTokenRequiredExceptionSchema,
  InvalidClientRequestTokenExceptionSchema,
  IdempotencyParameterMismatchExceptionSchema,
  CommentDoesNotExistExceptionSchema,
  CommentIdRequiredExceptionSchema,
  InvalidCommentIdExceptionSchema,
  CommentContentRequiredExceptionSchema,
  CommentContentSizeLimitExceededExceptionSchema,
  PostCommentReplyOutputSchema,
  PostCommentReplyInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413PostCommentReplyHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.PostCommentReply',
  describeRoute({
    operationId: 'PostCommentReply',
    description:
      'Posts a comment in reply to an existing comment on a comparison between commits or a pull request.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PostCommentReplyOutputSchema) } },
      },
      '480': {
        description: 'ClientRequestTokenRequiredException',
        content: {
          'application/json': { schema: resolver(ClientRequestTokenRequiredExceptionSchema) },
        },
      },
      '481': {
        description: 'InvalidClientRequestTokenException',
        content: {
          'application/json': { schema: resolver(InvalidClientRequestTokenExceptionSchema) },
        },
      },
      '482': {
        description: 'IdempotencyParameterMismatchException',
        content: {
          'application/json': { schema: resolver(IdempotencyParameterMismatchExceptionSchema) },
        },
      },
      '483': {
        description: 'CommentContentRequiredException',
        content: {
          'application/json': { schema: resolver(CommentContentRequiredExceptionSchema) },
        },
      },
      '484': {
        description: 'CommentContentSizeLimitExceededException',
        content: {
          'application/json': { schema: resolver(CommentContentSizeLimitExceededExceptionSchema) },
        },
      },
      '485': {
        description: 'CommentDoesNotExistException',
        content: { 'application/json': { schema: resolver(CommentDoesNotExistExceptionSchema) } },
      },
      '486': {
        description: 'CommentIdRequiredException',
        content: { 'application/json': { schema: resolver(CommentIdRequiredExceptionSchema) } },
      },
      '487': {
        description: 'InvalidCommentIdException',
        content: { 'application/json': { schema: resolver(InvalidCommentIdExceptionSchema) } },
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
      'x-amz-target': "'CodeCommit_20150413.PostCommentReply'",
    }),
  ),
  validator('json', PostCommentReplyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
