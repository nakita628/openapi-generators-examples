import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PaginationSchema,
  SortingSchema,
  EventSchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const eventsListHandler = new Hono().post(
  '/events.list',
  describeRoute({
    tags: ['Events'],
    summary: 'List all events',
    description: 'Events are an audit trail of important events that happen in the knowledge base.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: z.array(EventSchema).exactOptional(),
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
    operationId: 'eventsList',
  }),
  validator(
    'json',
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        name: z
          .string()
          .meta({
            description:
              'Filter to a specific event, e.g. "collections.create". Event names are in the format "objects.verb"',
          })
          .exactOptional(),
        actorId: z
          .uuid()
          .meta({ description: 'Filter to events performed by the selected user' })
          .exactOptional(),
        documentId: z
          .uuid()
          .meta({ description: 'Filter to events performed in the selected document' })
          .exactOptional(),
        collectionId: z
          .uuid()
          .meta({ description: 'Filter to events performed in the selected collection' })
          .exactOptional(),
        auditLog: z
          .boolean()
          .meta({
            description:
              'Whether to return detailed events suitable for an audit log. Without this flag less detailed event types will be returned.',
          })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
