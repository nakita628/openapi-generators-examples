import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const xAmzTargetCodeCommit20150413PostCommentReplyHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.PostCommentReply',
  describeRoute({
    operationId: 'PostCommentReply',
    description:
      'Posts a comment in reply to an existing comment on a comparison between commits or a pull request.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PostCommentReplyOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ClientRequestTokenRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ClientRequestTokenRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidClientRequestTokenException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidClientRequestTokenExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'IdempotencyParameterMismatchException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IdempotencyParameterMismatchExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'CommentContentRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommentContentRequiredExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'CommentContentSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommentContentSizeLimitExceededExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'CommentDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommentDoesNotExistExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'CommentIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommentIdRequiredExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'InvalidCommentIdException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidCommentIdExceptionSchema)),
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
        'x-amz-target': Type.Literal('CodeCommit_20150413.PostCommentReply'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(PostCommentReplyInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
