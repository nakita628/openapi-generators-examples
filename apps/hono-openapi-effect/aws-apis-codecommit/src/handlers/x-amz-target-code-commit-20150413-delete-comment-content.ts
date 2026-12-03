import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteCommentContentOutputSchema)),
          },
        },
      },
      '480': {
        description: 'CommentDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CommentDoesNotExistExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'CommentIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CommentIdRequiredExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidCommentIdException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidCommentIdExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'CommentDeletedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CommentDeletedExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('CodeCommit_20150413.DeleteCommentContent'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteCommentContentInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
