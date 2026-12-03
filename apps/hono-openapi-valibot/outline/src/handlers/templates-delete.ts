import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const templatesDeleteHandler = new Hono().post(
  '/templates.delete',
  describeRoute({
    tags: ['Templates'],
    summary: 'Delete a template',
    description:
      'Delete a template by its unique identifier. This will soft-delete the template, it can be restored later.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': { schema: resolver(v.partial(v.object({ success: v.boolean() }))) },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'templatesDelete',
  }),
  validator(
    'json',
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
