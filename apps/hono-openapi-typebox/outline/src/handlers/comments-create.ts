import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CommentSchema,
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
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

export const commentsCreateHandler = new Hono().post(
  '/comments.create',
  describeRoute({
    tags: ['Comments'],
    summary: 'Create a comment',
    description:
      'Add a comment or reply to a document, either `data` or `text` is required. Provide `anchorText` to create an inline comment attached to a specific text range in the document.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(Type.Object({ data: Type.Optional(CommentSchema) })),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'commentsCreate',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        id: Type.Optional(Type.String({ format: 'uuid' })),
        documentId: Type.String({ format: 'uuid' }),
        parentCommentId: Type.Optional(Type.String({ format: 'uuid' })),
        data: Type.Optional(Type.Object({}, { description: 'The body of the comment.' })),
        text: Type.Optional(
          Type.String({
            maxLength: 10000,
            description: 'The body of the comment in markdown.',
            examples: ['Sounds great'],
          }),
        ),
        anchorText: Type.Optional(
          Type.String({
            description:
              "Plain text substring to anchor the comment to as an inline comment. The first occurrence in the document's plain text is used unless disambiguated by `anchorPrefix` and/or `anchorSuffix`.",
          }),
        ),
        anchorPrefix: Type.Optional(
          Type.String({
            description:
              'Text immediately preceding `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
          }),
        ),
        anchorSuffix: Type.Optional(
          Type.String({
            description:
              'Text immediately following `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
