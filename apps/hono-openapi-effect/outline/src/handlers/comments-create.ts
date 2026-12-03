import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CommentSchema,
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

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
              Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CommentSchema) })),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        documentId: Schema.String.check(Schema.isUUID()),
        parentCommentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        data: Schema.optionalKey(
          Schema.Struct({}).annotate({ description: 'The body of the comment.' }),
        ),
        text: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 10000, {
              expected: 'a string of at most 10000 characters',
            }),
          ).annotate({
            description: 'The body of the comment in markdown.',
            jsonSchemaExamples: ['Sounds great'],
          }),
        ),
        anchorText: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Plain text substring to anchor the comment to as an inline comment. The first occurrence in the document's plain text is used unless disambiguated by `anchorPrefix` and/or `anchorSuffix`.",
          }),
        ),
        anchorPrefix: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Text immediately preceding `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
          }),
        ),
        anchorSuffix: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Text immediately following `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
