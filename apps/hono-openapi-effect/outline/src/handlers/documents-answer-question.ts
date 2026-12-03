import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DocumentSchema,
  SearchResultSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsAnswerQuestionHandler = new Hono().post(
  '/documents.answerQuestion',
  describeRoute({
    tags: ['Documents'],
    summary: 'Query documents with natural language',
    description:
      'This method allows asking direct questions of your documents – where possible an answer will be provided. Search results will be restricted to those accessible by the current access token. Note that "AI answers" must be enabled for the workspace.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
                  policies: Schema.optionalKey(Schema.Array(PolicySchema)),
                  search: Schema.optionalKey(SearchResultSchema),
                }),
              ),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'documentsAnswerQuestion',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        query: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['What is our holiday policy?'] }),
        ),
        userId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description:
              'Any documents that have not been edited by the user identifier will be filtered out',
          }),
        ),
        collectionId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'A collection to search within',
          }),
        ),
        documentId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'A document to search within',
          }),
        ),
        statusFilter: Schema.optionalKey(
          Schema.Literals(['draft', 'archived', 'published']).annotate({
            description: 'Any documents that are not in the specified status will be filtered out',
          }),
        ),
        dateFilter: Schema.optionalKey(
          Schema.Literals(['day', 'week', 'month', 'year']).annotate({
            description:
              'Any documents that have not been updated within the specified period will be filtered out',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
