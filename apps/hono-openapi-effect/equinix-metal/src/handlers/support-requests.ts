import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, SupportRequestInputSchema } from '../components'

export const supportRequestsHandler = new Hono().post(
  '/support-requests',
  describeRoute({
    description: 'Support Ticket.',
    operationId: 'requestSuppert',
    responses: {
      '204': { description: 'no content' },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'unauthorized',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'forbidden',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'not found',
      },
      '422': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'unprocessable entity',
      },
    },
    summary: 'Create a support ticket',
    tags: ['SupportRequest'],
  }),
  validator('json', Schema.toStandardSchemaV1(SupportRequestInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
