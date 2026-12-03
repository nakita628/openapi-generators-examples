import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CollectionSchema,
  DocumentSchema,
  PolicySchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsMoveHandler = new Hono().post(
  '/documents.move',
  describeRoute({
    tags: ['Documents'],
    summary: 'Move a document',
    description:
      'Move a document to a new location or collection. If no parent document is provided, the document will be moved to the collection root.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(
                    Schema.Struct({
                      documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
                      collections: Schema.optionalKey(Schema.Array(CollectionSchema)),
                    }),
                  ),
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
    operationId: 'documentsMove',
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
        collectionId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        parentDocumentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        index: Schema.optionalKey(
          Schema.Number.annotate({ description: 'The position index in the collection structure' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
