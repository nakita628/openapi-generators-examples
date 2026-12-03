import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AccessDeniedSchema, OsBrowsersSchema } from '../components'

export const osBrowsersHandler = new Hono().get(
  '/os-browsers',
  describeRoute({
    description: 'Fetch all os browsers combinations available on lambdatest platform.',
    operationId: 'os-browsers',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OsBrowsersSchema) } },
        description: 'successful operation',
      },
      '401': {
        content: { 'application/json': { schema: resolver(AccessDeniedSchema) } },
        description: 'Access denied. Auth error.',
      },
    },
    security: [{ basicAuth: [] }],
    summary: 'Fetch all available os-browser combinations.',
    tags: ['Get OS-Browsers'],
  }),
  validator('query', z.object({ os: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
