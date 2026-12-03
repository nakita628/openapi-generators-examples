import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { ServiceInfoSchema, ErrorResponseSchema } from '../components'

export const serviceInfoHandler = new Hono().get(
  '/service-info',
  describeRoute({
    tags: ['Service Info'],
    summary: 'GetServiceInfo',
    description:
      'Includes information related, but not limited to, the workflow descriptor formats, versions supported, the WES API versions supported, and information about general service availability and access.',
    operationId: 'GetServiceInfo',
    responses: {
      '200': {
        description: '',
        headers: {},
        content: { 'application/json': { schema: resolver(ServiceInfoSchema) } },
      },
      '400': {
        description: 'The request is malformed.',
        content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
      },
      '401': {
        description: 'The request is unauthorized.',
        content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
      },
      '403': {
        description: 'The requester is not authorized to perform this action.',
        content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
      },
      '500': {
        description: 'An unexpected error occurred.',
        content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
      },
    },
    deprecated: false,
  }),
  (c) => { throw new Error('Not implemented') },
)
