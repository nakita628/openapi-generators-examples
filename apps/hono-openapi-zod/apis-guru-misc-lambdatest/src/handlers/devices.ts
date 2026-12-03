import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AccessDeniedSchema, OsDevicesSchema } from '../components'

export const devicesHandler = new Hono().get(
  '/devices',
  describeRoute({
    description: 'Fetch all os devices combinations available on lambdatest platform.',
    operationId: 'devices',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OsDevicesSchema) } },
        description: 'successful operation',
      },
      '401': {
        content: { 'application/json': { schema: resolver(AccessDeniedSchema) } },
        description: 'Access denied. Auth error.',
      },
    },
    security: [{ basicAuth: [] }],
    summary: 'Fetch all available device combinations.',
    tags: ['Get Devices'],
  }),
  validator('query', z.object({ os: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
