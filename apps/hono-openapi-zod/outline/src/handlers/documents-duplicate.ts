import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                data: z
                  .object({ documents: z.array(DocumentSchema).exactOptional() })
                  .exactOptional(),
                policies: z.array(PolicySchema).exactOptional(),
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
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
      title: z
        .string()
        .max(100)
        .meta({ description: 'New title for the duplicated document' })
        .exactOptional(),
      recursive: z
        .boolean()
        .meta({ description: 'Whether child documents should also be duplicated' })
        .exactOptional(),
      publish: z
        .boolean()
        .meta({ description: 'Whether the new document should be published' })
        .exactOptional(),
      collectionId: z
        .uuid()
        .meta({ description: 'Identifier for the collection the document should be copied to' })
        .exactOptional(),
      parentDocumentId: z
        .uuid()
        .meta({
          description: 'Identifier for the parent document the document should be copied to',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
