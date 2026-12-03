import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { ErrorSchema, OperatingSystemListSchema } from '../components'

export const operatingSystemVersionsHandler = new Hono().get(
  '/operating-system-versions',
  describeRoute({
    description: 'Provides a listing of available operating system versions.',
    operationId: 'findOperatingSystemVersion',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OperatingSystemListSchema) } },
        description: 'ok',
      },
      '401': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'unauthorized',
      },
    },
    summary: 'Retrieve all operating system versions',
    tags: ['OperatingSystems'],
  }),
  (c) => { throw new Error('Not implemented') },
)
