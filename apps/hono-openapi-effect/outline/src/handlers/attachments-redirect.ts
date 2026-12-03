import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const attachmentsRedirectHandler = new Hono().post(
  '/attachments.redirect',
  describeRoute({
    tags: ['Attachments'],
    summary: 'Retrieve an attachment',
    description:
      'Load an attachment from where it is stored based on the id. If the attachment is private then a temporary, signed url with embedded credentials is generated on demand.',
    responses: {
      '302': { description: 'Redirect to the attachment URL' },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'attachmentsRedirect',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the attachment.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
