import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { WebConfigSchema, _500Response } from '../components'

export const configHandler = new Hono().get(
  '/config',
  describeRoute({
    summary: 'Get the web config',
    operationId: 'GetWebConfig',
    tags: ['Internal'],
    responses: {
      '200': {
        description: 'The current web config',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebConfigSchema)) },
        },
      },
      '500': _500Response,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
