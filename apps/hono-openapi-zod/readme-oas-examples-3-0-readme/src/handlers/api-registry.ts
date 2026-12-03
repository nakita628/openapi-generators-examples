import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorREGISTRYNOTFOUNDResponse } from '../components'

export const apiRegistryHandler = new Hono().get(
  '/api-registry/:uuid',
  describeRoute({
    operationId: 'getAPIRegistry',
    summary: 'Retrieve an entry from the API Registry',
    description: "Get an API definition file that's been uploaded to ReadMe.",
    tags: ['API Registry'],
    responses: {
      '200': {
        description: 'Successfully retrieved API registry entry.',
        content: { 'application/json': { schema: resolver(z.object({})) } },
      },
      '404': ErrorREGISTRYNOTFOUNDResponse,
    },
  }),
  validator('param', z.object({ uuid: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
