import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  DocumentSchema,
  PolicySchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsUnpublishHandler = new Hono().post(
  '/documents.unpublish',
  describeRoute({
    tags: ['Documents'],
    summary: 'Unpublish a document',
    description:
      'Unpublishing a document moves it back to a draft status and out of the collection.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(DocumentSchema),
                  policies: Schema.optionalKey(Schema.Array(PolicySchema)),
                }),
              ),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'documentsUnpublish',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          jsonSchemaExamples: ['hDYep1TPAM'],
        }),
        detach: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
          description: 'Whether to detach the document from the collection',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
