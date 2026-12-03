import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/octet-stream': { schema: resolver(type('File')) } },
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
    type({ id: type('string.uuid').describe('Unique identifier for the file operation.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
