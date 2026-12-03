import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { ErrorSchema, SupportRequestInputSchema } from '../components'

export const supportRequestsHandler = new Hono().post(
  '/support-requests',
  describeRoute({
    description: 'Support Ticket.',
    operationId: 'requestSuppert',
    responses: {
      '204': { description: 'no content' },
      '401': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'unauthorized',
      },
      '403': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'forbidden',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'not found',
      },
      '422': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'unprocessable entity',
      },
    },
    summary: 'Create a support ticket',
    tags: ['SupportRequest'],
  }),
  validator('json', SupportRequestInputSchema),
  (c) => { throw new Error('Not implemented') },
)
