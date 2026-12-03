import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CommentDoesNotExistExceptionSchema,
  CommentIdRequiredExceptionSchema,
  InvalidCommentIdExceptionSchema,
  CommentDeletedExceptionSchema,
  CommentContentRequiredExceptionSchema,
  CommentContentSizeLimitExceededExceptionSchema,
  UpdateCommentOutputSchema,
  UpdateCommentInputSchema,
  CommentNotCreatedByCallerExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413UpdateCommentHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UpdateComment',
  describeRoute({
    operationId: 'UpdateComment',
    description: 'Replaces the contents of a comment.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateCommentOutputSchema)),
          },
        },
      },
      '480': {
        description: 'CommentContentRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CommentContentRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'CommentContentSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(CommentContentSizeLimitExceededExceptionSchema),
            ),
          },
        },
      },
      '482': {
        description: 'CommentDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CommentDoesNotExistExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'CommentIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CommentIdRequiredExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidCommentIdException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidCommentIdExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'CommentNotCreatedByCallerException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CommentNotCreatedByCallerExceptionSchema)),
          },
        },
      },
      '486': {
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
        'x-amz-target': Schema.Literal('CodeCommit_20150413.UpdateComment'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateCommentInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
