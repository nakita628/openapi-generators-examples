import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const fileOperationsRedirectHandler = new Hono().post(
  '/fileOperations.redirect',
  describeRoute({
    tags: ['FileOperations'],
    summary: 'Retrieve the file',
    description:
      'Load the resulting file from where it is stored based on the id. A temporary, signed url with embedded credentials is generated on demand.',
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/octet-stream': { schema: resolver(v.file()) } },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'fileOperationsRedirect',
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
        v.description('Unique identifier for the file operation.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
