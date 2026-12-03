import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { _404Response, _500Response } from '../components'

export const openapiHandler = new Hono().get(
  '/openapi/:version/_openapi',
  describeRoute({
    description: 'Get the OpenAPI spec for a specific API version',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.object({})) } },
        description: 'The OpenAPI spec',
      },
      '404': _404Response,
      '500': _500Response,
    },
    security: [{ jwt: [] }],
    tags: ['OpenApi'],
  }),
  validator('param', z.object({ version: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
