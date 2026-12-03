import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const cacheHandler = new Hono().delete(
  '/cache/:source_id',
  describeRoute({
    operationId: 'purge_source',
    responses: {
      '200': {
        content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: "The source's cached tiles are gone, or tile cacheing is disabled.",
      },
      '404': { description: 'No such source' },
    },
    tags: ['crate::srv'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ source_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
