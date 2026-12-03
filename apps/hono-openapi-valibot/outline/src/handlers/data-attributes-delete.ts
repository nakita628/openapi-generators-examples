import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const dataAttributesDeleteHandler = new Hono().post(
  '/dataAttributes.delete',
  describeRoute({
    tags: ['DataAttributes'],
    summary: 'Delete a data attribute',
    description: 'Delete a data attribute. Only admins can delete data attributes.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
              ),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'dataAttributesDelete',
  }),
  validator(
    'json',
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the data attribute.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
