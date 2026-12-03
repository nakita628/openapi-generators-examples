import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { McpRequestSchema, AdapterSchema } from '../components'

export const adaptersHandler = new Hono()
  .get('/adapters', (c) => { throw new Error('Not implemented') })
  .post(
    '/adapters',
    sValidator(
      'json',
      z.object({
        name: z.string(),
        imageName: z.string(),
        imageVersion: z.string(),
        description: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/adapters/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/adapters/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', AdapterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/adapters/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/adapters/:name/status', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/adapters/:name/logs', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/adapters/:name/mcp',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'header',
      z.object({
        'mcp-protocol-version': z.literal('2026-07-28'),
        'mcp-method': z.string(),
        'mcp-name': z.string().exactOptional(),
        accept: z.string().meta({ examples: ['application/json, text/event-stream'] }),
      }),
    ),
    sValidator('json', McpRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
