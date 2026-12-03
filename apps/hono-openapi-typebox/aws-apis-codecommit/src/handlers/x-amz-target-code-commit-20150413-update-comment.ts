import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const xAmzTargetCodeCommit20150413UpdateCommentHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UpdateComment',
  describeRoute({
    operationId: 'UpdateComment',
    description: 'Replaces the contents of a comment.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(UpdateCommentOutputSchema)) },
        },
      },
      '480': {
        description: 'CommentContentRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommentContentRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'CommentContentSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommentContentSizeLimitExceededExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'CommentDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommentDoesNotExistExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'CommentIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommentIdRequiredExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidCommentIdException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidCommentIdExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'CommentNotCreatedByCallerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommentNotCreatedByCallerExceptionSchema)),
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
        'x-amz-target': Type.Literal('CodeCommit_20150413.UpdateComment'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(UpdateCommentInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
