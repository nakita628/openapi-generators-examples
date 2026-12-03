import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            schema: resolver(toStandardSchemaV1(CommentDoesNotExistExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'CommentIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommentIdRequiredExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidCommentIdException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidCommentIdExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidReactionValueException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidReactionValueExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ReactionValueRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ReactionValueRequiredExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ReactionLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ReactionLimitExceededExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'CommentDeletedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommentDeletedExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-target': Type.Literal('CodeCommit_20150413.PutCommentReaction'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(PutCommentReactionInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
