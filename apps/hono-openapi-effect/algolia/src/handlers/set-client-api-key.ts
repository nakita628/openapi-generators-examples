import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const setClientApiKeyHandler = new Hono().get(
  '/setClientApiKey',
  describeRoute({
    tags: ['search'],
    operationId: 'setClientApiKey',
    summary: 'Switch the API key used to authenticate requests',
    description: 'Switch the API key used to authenticate requests.\n',
    responses: { '204': { description: 'No content.' } },
  }),
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
