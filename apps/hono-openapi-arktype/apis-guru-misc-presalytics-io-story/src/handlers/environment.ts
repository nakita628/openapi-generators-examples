import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { BadrequestResponse, UnauthorizedResponse } from '../components'

export const environmentHandler = new Hono().get(
  '/environment/',
  describeRoute({
    description: 'pass rendering metadata to the client-side scripts',
    operationId: 'get_environment',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type({})) } },
        description: 'Success',
      },
      '400': BadrequestResponse,
      '401': UnauthorizedResponse,
    },
    summary: 'Environment: Get',
  }),
  (c) => { throw new Error('Not implemented') },
)
