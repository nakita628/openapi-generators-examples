import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PaginationSchema,
  SortingSchema,
  PolicySchema,
  TemplateSchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const templatesListHandler = new Hono().post(
  '/templates.list',
  describeRoute({
    tags: ['Templates'],
    summary: 'List all templates',
    description:
      'List all templates available to the current user. Optionally filter by collection. Templates not associated with a collection are workspace-wide.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: z.array(TemplateSchema).exactOptional(),
                policies: z.array(PolicySchema).exactOptional(),
                pagination: PaginationSchema.exactOptional(),
              }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'templatesList',
  }),
  validator(
    'json',
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        collectionId: z
          .uuid()
          .meta({ description: 'Optionally filter to a specific collection' })
          .exactOptional(),
        query: z
          .string()
          .meta({ description: 'Search query to filter templates by title' })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
