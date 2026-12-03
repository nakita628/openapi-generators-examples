import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import {
  ConfigSchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
} from '../components'

export const rootHandler = new Hono().get(
  '/root/config/',
  describeRoute({
    operationId: 'root_config_retrieve',
    description: 'Retrieve public configuration options',
    tags: ['root'],
    security: [{ authentik: [] }, {}],
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ConfigSchema) } },
        description: '',
      },
      '400': ValidationErrorResponseResponse,
      '403': GenericErrorResponseResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
