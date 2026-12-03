import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { McpRequestSchema, AdapterSchema } from '../components'

export const adaptersHandler = new Hono()
  .get('/adapters', (c) => { throw new Error('Not implemented') })
  .post(
    '/adapters',
    sValidator(
      'json',
      type({
        name: 'string',
        imageName: 'string',
        imageVersion: 'string',
        'description?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/adapters/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/adapters/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', AdapterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/adapters/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/adapters/:name/status', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/adapters/:name/logs', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/adapters/:name/mcp',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'header',
      type({
        'mcp-protocol-version': "'2026-07-28'",
        'mcp-method': 'string',
        'mcp-name?': 'string',
        accept: 'string',
      }),
    ),
    sValidator('json', McpRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
