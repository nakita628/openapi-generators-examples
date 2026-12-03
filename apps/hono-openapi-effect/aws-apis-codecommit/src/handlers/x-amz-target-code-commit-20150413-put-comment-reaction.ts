import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        description: 'InvalidReactionValueException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidReactionValueExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ReactionValueRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ReactionValueRequiredExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ReactionLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ReactionLimitExceededExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeCommit_20150413.PutCommentReaction'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutCommentReactionInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
