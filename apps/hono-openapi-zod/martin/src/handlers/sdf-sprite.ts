import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const sdfSpriteHandler = new Hono()
  .get(
    '/sdf_sprite/:source_ids.json',
    describeRoute({
      operationId: 'get_sprite_sdf_json',
      responses: {
        '200': { content: { 'application/json': {} }, description: 'SDF sprite index JSON' },
        '404': { description: 'No matching sprite source' },
      },
      tags: ['crate::srv'],
    }),
    validator('param', z.object({ source_ids: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sdf_sprite/:source_ids.png',
    describeRoute({
      operationId: 'get_sprite_sdf_png',
      responses: {
        '200': {
          content: { 'image/png': {} },
          description: 'Combined signed-distance-field sprite image',
        },
        '404': { description: 'No matching sprite source' },
      },
      tags: ['crate::srv'],
    }),
    validator('param', z.object({ source_ids: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
