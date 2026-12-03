import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                data: z
                  .object({
                    documents: z.array(DocumentSchema).exactOptional(),
                    collections: z.array(CollectionSchema).exactOptional(),
                  })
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
    operationId: 'documentsMove',
  }),
  validator(
    'json',
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          examples: ['hDYep1TPAM'],
        }),
      collectionId: z.uuid().exactOptional(),
      parentDocumentId: z.uuid().exactOptional(),
      index: z
        .number()
        .meta({ description: 'The position index in the collection structure' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
