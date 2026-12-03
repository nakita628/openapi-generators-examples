import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CollectionSchema,
  PolicySchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const collectionsDuplicateHandler = new Hono().post(
  '/collections.duplicate',
  describeRoute({
    tags: ['Collections'],
    summary: 'Duplicate a collection',
    description:
      "Duplicate an existing collection along with its published documents. The\noriginal collection's settings – icon, color, permission, sharing, and\nsorting – are preserved on the copy. Draft and archived documents are\nnot duplicated. Document duplication runs asynchronously in the\nbackground, so the copy may initially be returned before all of its\ndocuments have been created.\n",
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: CollectionSchema.exactOptional(),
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
    operationId: 'collectionsDuplicate',
  }),
  validator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the collection to duplicate.' }),
      name: z
        .string()
        .max(100)
        .meta({
          description:
            "An optional name for the new collection. If omitted, the original collection's name is reused.",
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
