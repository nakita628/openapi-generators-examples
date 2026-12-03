import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DocumentSchema,
  PolicySchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsDuplicateHandler = new Hono().post(
  '/documents.duplicate',
  describeRoute({
    tags: ['Documents'],
    summary: 'Duplicate a document',
    description:
      'This method allows you to duplicate an existing document and optionally all of its child documents.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(
                    Schema.Struct({ documents: Schema.optionalKey(Schema.Array(DocumentSchema)) }),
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
    operationId: 'documentsDuplicate',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
        title: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'New title for the duplicated document' }),
        ),
        recursive: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether child documents should also be duplicated',
          }),
        ),
        publish: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Whether the new document should be published' }),
        ),
        collectionId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier for the collection the document should be copied to',
          }),
        ),
        parentDocumentId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier for the parent document the document should be copied to',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
