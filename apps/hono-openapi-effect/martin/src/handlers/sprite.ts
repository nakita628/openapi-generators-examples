import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const spriteHandler = new Hono()
  .get(
    '/sprite/:source_ids.json',
    describeRoute({
      operationId: 'get_sprite_json',
      responses: {
        '200': { content: { 'application/json': {} }, description: 'Sprite index JSON' },
        '404': { description: 'No matching sprite source' },
      },
      tags: ['crate::srv'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ source_ids: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sprite/:source_ids.png',
    describeRoute({
      operationId: 'get_sprite_png',
      responses: {
        '200': { content: { 'image/png': {} }, description: 'Combined sprite image' },
        '404': { description: 'No matching sprite source' },
      },
      tags: ['crate::srv'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ source_ids: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
