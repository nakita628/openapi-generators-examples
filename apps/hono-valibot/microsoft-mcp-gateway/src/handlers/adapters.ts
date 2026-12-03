import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { McpRequestSchema, AdapterSchema } from '../components'

export const adaptersHandler = new Hono()
  .get('/adapters', (c) => { throw new Error('Not implemented') })
  .post(
    '/adapters',
    sValidator(
      'json',
      v.object({
        name: v.string(),
        imageName: v.string(),
        imageVersion: v.string(),
        description: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/adapters/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/adapters/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('json', AdapterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/adapters/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/adapters/:name/status', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/adapters/:name/logs', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/adapters/:name/mcp',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'header',
      v.object({
        'mcp-protocol-version': v.literal('2026-07-28'),
        'mcp-method': v.string(),
        'mcp-name': v.optional(v.string()),
        accept: v.pipe(
          v.string(),
          v.metadata({ examples: ['application/json, text/event-stream'] }),
        ),
      }),
    ),
    sValidator('json', McpRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
