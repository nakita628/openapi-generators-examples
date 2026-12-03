import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AttachmentSchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const attachmentsCreateFromUrlHandler = new Hono().post(
  '/attachments.createFromUrl',
  describeRoute({
    tags: ['Attachments'],
    summary: 'Create an attachment from a URL',
    description:
      'Fetch a file from a remote URL and store it as an attachment. Unlike `attachments.create`, the server downloads and uploads the file, so the returned attachment is immediately available.',
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(type({ 'data?': AttachmentSchema })) } },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'attachmentsCreateFromUrl',
  }),
  validator(
    'json',
    type({
      url: type('string.url').describe('The remote URL to fetch the file from.'),
      'documentId?': type('string.uuid').describe(
        'Identifier for the associated document, if any.',
      ),
      'id?': type('string.uuid').describe(
        'An optional client-generated identifier for the attachment.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
