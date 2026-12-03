import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('header', v.partial(v.object({ authorization: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
