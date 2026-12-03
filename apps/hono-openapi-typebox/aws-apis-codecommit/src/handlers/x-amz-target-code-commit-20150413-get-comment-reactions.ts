import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const xAmzTargetCodeCommit20150413GetCommentReactionsHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetCommentReactions',
  describeRoute({
    operationId: 'GetCommentReactions',
    description:
      'Returns information about reactions to a specified comment ID. Reactions from users who have been deleted will not be included in the count.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetCommentReactionsOutputSchema)),
          },
        },
      },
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
        description: 'InvalidReactionUserArnException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidReactionUserArnExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidMaxResultsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidMaxResultsExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidContinuationTokenException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidContinuationTokenExceptionSchema)),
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
    'query',
    toStandardSchemaV1(
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
  ),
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
        'x-amz-target': Type.Literal('CodeCommit_20150413.GetCommentReactions'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(GetCommentReactionsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
