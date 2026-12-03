import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorConflictSchema, ErrorNotFoundSchema, FormattedApiPluginSchema } from '../components'

export const pluginsHandler = new Hono().get(
  '/plugins/:slug',
  describeRoute({
    operationId: 'getPlugin',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FormattedApiPluginSchema)),
          },
        },
        description: 'OK',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorNotFoundSchema)) },
        },
        description: 'Element not found',
      },
      '409': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorConflictSchema)) },
        },
        description: 'Invalid arguments: wrong or missing parameters',
      },
    },
    summary: 'Fetches a plugin by slug or id',
    tags: ['plugins'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
