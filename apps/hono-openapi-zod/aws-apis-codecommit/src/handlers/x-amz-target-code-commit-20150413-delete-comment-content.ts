import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodeCommit_20150413.DeleteCommentContent'),
    }),
  ),
  validator('json', DeleteCommentContentInputSchema),
  (c) => { throw new Error('Not implemented') },
)
