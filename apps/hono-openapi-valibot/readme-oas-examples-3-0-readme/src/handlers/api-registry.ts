import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(v.object({})) } },
      },
      '404': ErrorREGISTRYNOTFOUNDResponse,
    },
  }),
  validator('param', v.object({ uuid: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
