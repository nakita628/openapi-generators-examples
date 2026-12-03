import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const attachmentsDeleteHandler = new Hono().post(
  '/attachments.delete',
  describeRoute({
    tags: ['Attachments'],
    summary: 'Delete an attachment',
    description:
      'Deleting an attachment is permanent. It will not delete references or links to the attachment that may exist in your documents.',
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(type({ 'success?': 'boolean' })) } },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'attachmentsDelete',
  }),
  validator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the attachment.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
