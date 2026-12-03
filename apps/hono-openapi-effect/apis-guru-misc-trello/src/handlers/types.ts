import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const typesHandler = new Hono().get(
  '/types/:id',
  describeRoute({
    operationId: 'getTypesById',
    responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
    security: [{ api_key: [] }, { api_token: [] }],
    summary: 'getTypesById()',
    tags: ['type'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
