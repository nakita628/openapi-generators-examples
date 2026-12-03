import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ConfigSchema, HTTPValidationErrorSchema } from '../components'

export const configHandler = new Hono().get(
  '/config',
  describeRoute({
    operationId: 'config_config_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ConfigSchema) } },
        description: 'Successful Response',
      },
      '422': {
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        description: 'Validation Error',
      },
    },
    summary: 'Config',
  }),
  validator('header', z.object({ authorization: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
