import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import {
  OrganizationDataSchema,
  BadRequestResponse,
  ServerErrorResponse,
  UnauthorizedResponse,
  UnprocessableEntityResponse,
} from '../components'

export const organizationHandler = new Hono().get(
  '/organization',
  describeRoute({
    description: 'Retrieves the data of organization.',
    operationId: 'GetOrganizationData',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OrganizationDataSchema)),
          },
        },
        description: 'Success response',
        headers: {
          'Retry-After': {
            description: 'How many seconds you have to wait before making new request.',
            schema: { format: 'int32', type: 'integer' },
          },
          'X-RateLimit-Limit': {
            description: 'Request limit per minute.',
            schema: { format: 'int32', type: 'integer' },
          },
          'X-RateLimit-Remaining': {
            description: 'The number of requests left for the time window.',
            schema: { format: 'int32', type: 'integer' },
          },
          'X-RateLimit-Reset': {
            description: 'The timestamp at which the current rate limit window resets.',
            schema: { format: 'int32', type: 'integer' },
          },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '422': UnprocessableEntityResponse,
      '500': ServerErrorResponse,
    },
    summary: 'Retrieve a organization data.',
    tags: ['Organization'],
  }),
  (c) => { throw new Error('Not implemented') },
)
