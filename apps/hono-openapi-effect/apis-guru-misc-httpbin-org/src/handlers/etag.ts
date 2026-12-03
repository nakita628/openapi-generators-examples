import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const etagHandler = new Hono().get(
  '/etag/:etag',
  describeRoute({
    responses: { '200': { description: 'Normal response' }, '412': { description: 'match' } },
    summary:
      'Assumes the resource has the given etag and responds to If-None-Match and If-Match headers appropriately.',
    tags: ['Response inspection'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ etag: Schema.String }))),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'if-none-match': Schema.optionalKey(Schema.String),
        'if-match': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
