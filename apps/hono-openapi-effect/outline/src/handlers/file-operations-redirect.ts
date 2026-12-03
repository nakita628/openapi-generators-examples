import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/octet-stream': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
          },
        },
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the file operation.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
