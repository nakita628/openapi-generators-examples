import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  RevisionSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const revisionsUpdateHandler = new Hono().post(
  '/revisions.update',
  describeRoute({
    tags: ['Revisions'],
    summary: 'Update a revision',
    description:
      'Update the details of a revision. Currently only the name of the revision can be changed, which is used to label significant versions of a document.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(z.object({ data: RevisionSchema.exactOptional() })),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'revisionsUpdate',
  }),
  validator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the revision.' }),
      name: z
        .string()
        .max(255)
        .nullable()
        .meta({ description: 'The name of the revision, or `null` to remove an existing name.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
