import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { McpRequestSchema, AdapterSchema } from '../components'

export const adaptersHandler = new Hono()
  .get('/adapters', (c) => { throw new Error('Not implemented') })
  .post(
    '/adapters',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          imageName: Schema.String,
          imageVersion: Schema.String,
          description: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/adapters/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/adapters/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AdapterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/adapters/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/adapters/:name/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/adapters/:name/logs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/adapters/:name/mcp',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'mcp-protocol-version': Schema.Literal('2026-07-28'),
          'mcp-method': Schema.String,
          'mcp-name': Schema.optionalKey(Schema.String),
          accept: Schema.String.annotate({
            jsonSchemaExamples: ['application/json, text/event-stream'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(McpRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
