import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                'data?': type({ 'documents?': type(DocumentSchema).array() }),
                'policies?': type(PolicySchema).array(),
              }),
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
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('New title for the duplicated document'),
      'recursive?': type('boolean').describe('Whether child documents should also be duplicated'),
      'publish?': type('boolean').describe('Whether the new document should be published'),
      'collectionId?': type('string.uuid').describe(
        'Identifier for the collection the document should be copied to',
      ),
      'parentDocumentId?': type('string.uuid').describe(
        'Identifier for the parent document the document should be copied to',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
