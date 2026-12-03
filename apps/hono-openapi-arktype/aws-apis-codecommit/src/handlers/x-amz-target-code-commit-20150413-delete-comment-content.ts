import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DeleteCommentContentOutputSchema,
  DeleteCommentContentInputSchema,
  CommentDoesNotExistExceptionSchema,
  CommentIdRequiredExceptionSchema,
  InvalidCommentIdExceptionSchema,
  CommentDeletedExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413DeleteCommentContentHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent',
  describeRoute({
    operationId: 'DeleteCommentContent',
    description:
      'Deletes the content of a comment made on a change, file, or commit in a repository.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteCommentContentOutputSchema) } },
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
      'x-amz-target': "'CodeCommit_20150413.DeleteCommentContent'",
    }),
  ),
  validator('json', DeleteCommentContentInputSchema),
  (c) => { throw new Error('Not implemented') },
)
